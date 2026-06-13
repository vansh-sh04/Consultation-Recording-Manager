import fs from 'fs';
import express from 'express';
import cors from 'cors';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';
import { initDatabase, query, get, run } from './database.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

dotenv.config({ path: join(__dirname, '.env') });

const app = express();
const PORT = process.env.PORT || 5000;
const JWT_SECRET = process.env.JWT_SECRET || 'pundit_ji_secret_gold_key_2026';

app.use(cors());
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));

// Serve static recordings if any exist (or mock them)
app.use('/recordings', express.static(join(__dirname, 'recordings')));
app.use('/uploads', express.static(join(__dirname, 'uploads')));

// Authentication Middleware
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ error: 'Access token missing' });
  }

  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) {
      return res.status(403).json({ error: 'Token invalid or expired' });
    }
    req.user = user;
    next();
  });
};

// --- Auth Routes ---
app.post('/api/auth/register', async (req, res) => {
  try {
    const { name, email, phone, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ error: 'Name, email, and password are required' });
    }

    // Email format validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ error: 'Invalid email address format' });
    }

    // Password length validation
    if (password.length < 6) {
      return res.status(400).json({ error: 'Password must be at least 6 characters long' });
    }

    const existingUser = await get('SELECT id FROM users WHERE email = ?', [email]);
    if (existingUser) {
      return res.status(400).json({ error: 'User with this email already exists' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const result = await run(
      'INSERT INTO users (name, email, phone, password) VALUES (?, ?, ?, ?)',
      [name, email, phone, hashedPassword]
    );

    const token = jwt.sign({ id: result.id, name, email }, JWT_SECRET, { expiresIn: '7d' });
    res.status(201).json({ token, user: { id: result.id, name, email, phone } });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Registration failed' });
  }
});

app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required' });
    }

    const user = await get('SELECT * FROM users WHERE email = ?', [email]);
    if (!user) {
      return res.status(400).json({ error: 'Invalid email or password' });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ error: 'Invalid email or password' });
    }

    const token = jwt.sign({ id: user.id, name: user.name, email: user.email }, JWT_SECRET, { expiresIn: '7d' });
    res.json({ token, user: { id: user.id, name: user.name, email: user.email, phone: user.phone } });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Login failed' });
  }
});

app.get('/api/auth/me', authenticateToken, async (req, res) => {
  try {
    const user = await get('SELECT id, name, email, phone, created_at FROM users WHERE id = ?', [req.user.id]);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    res.json(user);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch profile' });
  }
});

app.patch('/api/auth/me', authenticateToken, async (req, res) => {
  try {
    const { name } = req.body;
    if (!name) {
      return res.status(400).json({ error: 'Name is required' });
    }
    await run('UPDATE users SET name = ? WHERE id = ?', [name, req.user.id]);
    res.json({ success: true, name });
  } catch (error) {
    res.status(500).json({ error: 'Failed to update profile' });
  }
});

// --- Dashboard & CRM Routes ---

// Get Dashboard Statistics
app.get('/api/dashboard/stats', authenticateToken, async (req, res) => {
  try {
    const customersCount = await get('SELECT COUNT(*) as count FROM customers');
    const consultationsCount = await get('SELECT COUNT(*) as count FROM consultations');
    const pendingFollowups = await get("SELECT COUNT(*) as count FROM followups WHERE status = 'Pending'");
    const recommendedProducts = await get('SELECT COUNT(*) as count FROM recommendations');

    // Recent activity timeline
    const activities = [
      { id: 1, type: 'consultation', text: 'New consultation recorded for Aarav Mehta', time: '10 mins ago' },
      { id: 2, type: 'recommendation', text: 'Natural Yellow Sapphire recommended to Kabir Kapoor', time: '1 hour ago' },
      { id: 3, type: 'followup', text: 'Follow-up call completed with Meera Sen', time: '3 hours ago' },
      { id: 4, type: 'customer', text: 'New customer profile registered: Ananya Rao', time: 'Yesterday' }
    ];

    res.json({
      totalCustomers: customersCount.count,
      totalConsultations: consultationsCount.count,
      pendingFollowups: pendingFollowups.count,
      recommendedProducts: recommendedProducts.count,
      activities
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to retrieve stats' });
  }
});

// Customers Routes
app.get('/api/customers', authenticateToken, async (req, res) => {
  try {
    const customers = await query('SELECT * FROM customers ORDER BY created_at DESC');
    res.json(customers);
  } catch (error) {
    res.status(500).json({ error: 'Failed to retrieve customers' });
  }
});

app.post('/api/customers', authenticateToken, async (req, res) => {
  try {
    const { name, email, phone, notes, recommendations } = req.body;
    if (!name || !email) {
      return res.status(400).json({ error: 'Name and email are required' });
    }
    const result = await run('INSERT INTO customers (name, email, phone, notes, recommendations) VALUES (?, ?, ?, ?, ?)', [name, email, phone, notes || '', recommendations || '']);
    res.status(201).json({ id: result.id, name, email, phone, notes, recommendations });
  } catch (error) {
    console.error(error);
    if (error.message.includes('UNIQUE')) {
      return res.status(400).json({ error: 'Customer with this email already exists' });
    }
    res.status(500).json({ error: 'Failed to create customer' });
  }
});

app.put('/api/customers/:id', authenticateToken, async (req, res) => {
  try {
    const { name, email, phone, notes, recommendations } = req.body;
    if (!name || !email) {
      return res.status(400).json({ error: 'Name and email are required' });
    }
    const existing = await get('SELECT id FROM customers WHERE email = ? AND id != ?', [email, req.params.id]);
    if (existing) {
      return res.status(400).json({ error: 'Another customer is already using this email' });
    }
    await run('UPDATE customers SET name = ?, email = ?, phone = ?, notes = ?, recommendations = ? WHERE id = ?', [name, email, phone, notes || '', recommendations || '', req.params.id]);
    res.json({ id: Number(req.params.id), name, email, phone, notes, recommendations });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to update customer details' });
  }
});

app.delete('/api/customers/:id', authenticateToken, async (req, res) => {
  try {
    await run('DELETE FROM customers WHERE id = ?', [req.params.id]);
    res.json({ success: true, id: Number(req.params.id) });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to delete customer' });
  }
});

// Helper to transcribe audio using Groq Whisper API
const transcribeAudioWithGroq = async (newConsultationId, filePath, finalStatus) => {
  try {
    const apiKey = process.env.GROQ_API_KEY;
    if (!apiKey) {
      throw new Error("GROQ_API_KEY is not defined in the server's .env file");
    }

    const fs = await import('fs');
    const fileBuffer = fs.readFileSync(filePath);
    
    let mimeType = 'audio/wav';
    if (filePath.endsWith('.mp3')) mimeType = 'audio/mp3';
    else if (filePath.endsWith('.m4a')) mimeType = 'audio/m4a';
    else if (filePath.endsWith('.webm')) mimeType = 'audio/webm';

    const fileBlob = new Blob([fileBuffer], { type: mimeType });
    const formData = new FormData();
    formData.append('file', fileBlob, 'audio.wav');
    formData.append('model', 'whisper-large-v3');
    formData.append('response_format', 'verbose_json');

    console.log(`Sending audio file for consultation #${newConsultationId} to Groq API...`);
    const response = await fetch('https://api.groq.com/openai/v1/audio/transcriptions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`
      },
      body: formData
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Groq API returned status ${response.status}: ${errorText}`);
    }

    const result = await response.json();
    const transcriptText = result.text || '';
    const duration = result.duration ? Math.round(result.duration) : 30;
    
    const segments = (result.segments || []).map(s => ({
      start: Number(s.start.toFixed(1)),
      end: Number(s.end.toFixed(1)),
      text: s.text
    }));

    await run(
      `UPDATE consultations 
       SET status = ?, duration_seconds = ?, transcript_text = ?, transcript_segments = ? 
       WHERE id = ?`,
      [finalStatus, duration, transcriptText, JSON.stringify(segments), newConsultationId]
    );
    console.log(`Groq transcription completed for consultation #${newConsultationId}`);

  } catch (err) {
    console.error(`Groq transcription failed for consultation #${newConsultationId}:`, err.message);
    try {
      await run(
        `UPDATE consultations 
         SET status = ?, transcript_text = ? 
         WHERE id = ?`,
        [finalStatus, `[Transcription failed: ${err.message}]`, newConsultationId]
      );
    } catch (dbErr) {
      console.error("Failed to update consultation with failure state:", dbErr);
    }
  }
};

// Consultations Routes
app.get('/api/consultations', authenticateToken, async (req, res) => {
  try {
    const consultations = await query(`
      SELECT c.*, cust.name as customer_name, cust.email as customer_email, u.name as consultant_name 
      FROM consultations c
      JOIN customers cust ON c.customer_id = cust.id
      JOIN users u ON c.consultant_id = u.id
      ORDER BY c.created_at DESC
    `);
    
    const formatted = consultations.map(c => {
      try {
        c.transcript_segments = c.transcript_segments ? JSON.parse(c.transcript_segments) : [];
      } catch (e) {
        c.transcript_segments = [];
      }
      try {
        c.timestamped_notes = c.timestamped_notes ? JSON.parse(c.timestamped_notes) : [];
      } catch (e) {
        c.timestamped_notes = [];
      }
      return c;
    });
    
    res.json(formatted);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to retrieve consultations' });
  }
});

app.post('/api/consultations', authenticateToken, async (req, res) => {
  try {
    const {
      customer_id,
      date,
      concern,
      status,
      recording_audio,
      duration_seconds,
      transcript_text,
      transcript_segments,
      notes,
      recommendations
    } = req.body;

    if (!customer_id || !date || !concern || !status) {
      return res.status(400).json({ error: 'Customer ID, date, concern, and status are required' });
    }

    let final_recording_url = '';
    let final_duration = duration_seconds || 0;
    let final_status = status;
    let localFilePath = '';
    
    if (recording_audio) {
      const uploadsDir = join(__dirname, 'uploads');
      if (!fs.existsSync(uploadsDir)) {
        fs.mkdirSync(uploadsDir);
      }
      
      const audioBuffer = Buffer.from(recording_audio, 'base64');
      const fileName = `consultation_rec_${Date.now()}.wav`;
      localFilePath = join(uploadsDir, fileName);
      fs.writeFileSync(localFilePath, audioBuffer);
      final_recording_url = `http://localhost:5000/uploads/${fileName}`;
      final_status = 'Transcribing...';
    }

    const result = await run(
      `INSERT INTO consultations (customer_id, consultant_id, date, concern, status, recording_url, duration_seconds, transcript_text, transcript_segments, notes, timestamped_notes) 
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        customer_id,
        req.user.id,
        date,
        concern,
        final_status,
        final_recording_url,
        final_duration,
        transcript_text || '',
        typeof transcript_segments === 'string' ? transcript_segments : JSON.stringify(transcript_segments || []),
        notes || '',
        '[]'
      ]
    );

    const newConsultationId = result.id;

    // Save recommendations inline if provided
    if (recommendations && recommendations.trim()) {
      await run(
        'INSERT INTO recommendations (consultation_id, product_name, product_type, description) VALUES (?, ?, ?, ?)',
        [newConsultationId, 'Initial Recommendation', 'other', recommendations]
      );
    }

    if (recording_audio && localFilePath) {
      // Trigger transcription in background
      transcribeAudioWithGroq(newConsultationId, localFilePath, status);
    }

    res.status(201).json({
      id: newConsultationId,
      customer_id,
      consultant_id: req.user.id,
      date,
      concern,
      status: final_status,
      recording_url: final_recording_url,
      duration_seconds: final_duration,
      transcript_text: transcript_text || '',
      transcript_segments: typeof transcript_segments === 'string' ? JSON.parse(transcript_segments) : (transcript_segments || []),
      notes,
      timestamped_notes: []
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to create consultation' });
  }
});

// Update consultation details, notes, and timestamped notes
app.put('/api/consultations/:id', authenticateToken, async (req, res) => {
  try {
    const { date, concern, status, notes, timestamped_notes } = req.body;
    const original = await get('SELECT * FROM consultations WHERE id = ?', [req.params.id]);
    if (!original) {
      return res.status(404).json({ error: 'Consultation not found' });
    }
    
    const newDate = date !== undefined ? date : original.date;
    const newConcern = concern !== undefined ? concern : original.concern;
    const newStatus = status !== undefined ? status : original.status;
    const newNotes = notes !== undefined ? notes : original.notes;
    const newTimestampedNotes = timestamped_notes !== undefined ? JSON.stringify(timestamped_notes) : original.timestamped_notes;

    await run(
      `UPDATE consultations 
       SET date = ?, concern = ?, status = ?, notes = ?, timestamped_notes = ? 
       WHERE id = ?`,
      [newDate, newConcern, newStatus, newNotes, newTimestampedNotes, req.params.id]
    );

    res.json({
      id: Number(req.params.id),
      date: newDate,
      concern: newConcern,
      status: newStatus,
      notes: newNotes,
      timestamped_notes: timestamped_notes || []
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to update consultation' });
  }
});

// Delete consultation
app.delete('/api/consultations/:id', authenticateToken, async (req, res) => {
  try {
    await run('DELETE FROM consultations WHERE id = ?', [req.params.id]);
    res.json({ success: true, id: Number(req.params.id) });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to delete consultation' });
  }
});

// Delete recommendation
app.delete('/api/recommendations/:id', authenticateToken, async (req, res) => {
  try {
    await run('DELETE FROM recommendations WHERE id = ?', [req.params.id]);
    res.json({ success: true, id: Number(req.params.id) });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to delete recommendation' });
  }
});

// Delete follow-up
app.delete('/api/followups/:id', authenticateToken, async (req, res) => {
  try {
    await run('DELETE FROM followups WHERE id = ?', [req.params.id]);
    res.json({ success: true, id: Number(req.params.id) });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to delete follow-up' });
  }
});

// Recommendations Routes
app.get('/api/recommendations', authenticateToken, async (req, res) => {
  try {
    const recommendations = await query(`
      SELECT r.*, c.customer_id, cust.name as customer_name, c.date as consultation_date
      FROM recommendations r
      JOIN consultations c ON r.consultation_id = c.id
      JOIN customers cust ON c.customer_id = cust.id
      ORDER BY r.created_at DESC
    `);
    res.json(recommendations);
  } catch (error) {
    res.status(500).json({ error: 'Failed to retrieve recommendations' });
  }
});

app.post('/api/recommendations', authenticateToken, async (req, res) => {
  try {
    const { consultation_id, product_name, product_type, description } = req.body;
    if (!consultation_id || !product_name || !product_type) {
      return res.status(400).json({ error: 'Consultation ID, product name, and type are required' });
    }
    const result = await run(
      'INSERT INTO recommendations (consultation_id, product_name, product_type, description) VALUES (?, ?, ?, ?)',
      [consultation_id, product_name, product_type, description]
    );
    res.status(201).json({ id: result.id, consultation_id, product_name, product_type, description });
  } catch (error) {
    res.status(500).json({ error: 'Failed to create recommendation' });
  }
});

// Follow-ups Routes
app.get('/api/followups', authenticateToken, async (req, res) => {
  try {
    const followups = await query(`
      SELECT f.*, cust.name as customer_name, cust.phone as customer_phone, c.concern as consultation_concern
      FROM followups f
      JOIN consultations c ON f.consultation_id = c.id
      JOIN customers cust ON c.customer_id = cust.id
      ORDER BY f.date ASC
    `);
    res.json(followups);
  } catch (error) {
    res.status(500).json({ error: 'Failed to retrieve follow-ups' });
  }
});

app.post('/api/followups', authenticateToken, async (req, res) => {
  try {
    const { consultation_id, date, notes, status } = req.body;
    if (!consultation_id || !date || !status) {
      return res.status(400).json({ error: 'Consultation ID, date, and status are required' });
    }
    const result = await run(
      'INSERT INTO followups (consultation_id, date, notes, status) VALUES (?, ?, ?, ?)',
      [consultation_id, date, notes, status]
    );
    res.status(201).json({ id: result.id, consultation_id, date, notes, status });
  } catch (error) {
    res.status(500).json({ error: 'Failed to create follow-up' });
  }
});

app.patch('/api/followups/:id', authenticateToken, async (req, res) => {
  try {
    const { status } = req.body;
    if (!status) {
      return res.status(400).json({ error: 'Status is required' });
    }
    await run('UPDATE followups SET status = ? WHERE id = ?', [status, req.params.id]);
    res.json({ success: true, id: req.params.id, status });
  } catch (error) {
    res.status(500).json({ error: 'Failed to update follow-up' });
  }
});

// --- Seed Data Helper Function ---
const seedDatabase = async () => {
  const users = await query('SELECT id FROM users');
  if (users.length > 0) {
    return; // Already seeded
  }

  console.log('Seeding initial luxury CRM database data...');

  // 1. Seed User (Consultant)
  const defaultPasswordHash = await bcrypt.hash('password123', 10);
  const consultant = await run(
    'INSERT INTO users (name, email, phone, password) VALUES (?, ?, ?, ?)',
    ['Pundit Harish Sharma', 'consultant@punditji.com', '+91 98765 43210', defaultPasswordHash]
  );
  const cid = consultant.id;

  // 2. Seed Customers
  const customerList = [
    { name: 'Aarav Mehta', email: 'aarav.mehta@gmail.com', phone: '+91 99112 23344', notes: 'Prefers morning slots. Sensitive to high heat. Jupiter-remedy focused.' },
    { name: 'Meera Sen', email: 'meera.sen@outlook.com', phone: '+91 98300 12345', notes: 'Interested in wellness bracelets. Focuses on mental peace and yoga.' },
    { name: 'Kabir Kapoor', email: 'kabir.k@kapoorfinance.com', phone: '+91 90022 88442', notes: 'Seeking confidence boosting stones (Ruby). Career expansion oriented.' },
    { name: 'Rohan Joshi', email: 'rohan.joshi@techcorp.in', phone: '+91 88877 66554', notes: 'Requires compatibility matching guidelines.' },
    { name: 'Ananya Rao', email: 'ananya.rao@lifestyle.com', phone: '+91 77665 44321', notes: 'Wellness practitioner. Prefers copper yantras.' }
  ];

  const custIds = [];
  for (const c of customerList) {
    const r = await run('INSERT INTO customers (name, email, phone, notes) VALUES (?, ?, ?, ?)', [c.name, c.email, c.phone, c.notes]);
    custIds.push(r.id);
  }

  // 3. Seed Mock Whisper transcript segments for a gemstone recommendation
  const transcriptSegments = [
    { start: 0.0, end: 5.5, text: "Welcome Aarav. Let's analyze your planetary transit alignments today." },
    { start: 5.5, end: 12.0, text: "I see that your Saturn dasha is active, but your natal Jupiter in the 9th house is weak." },
    { start: 12.0, end: 18.2, text: "This imbalance is causing obstacles in your business ventures and financial blocks." },
    { start: 18.2, end: 24.8, text: "I strongly recommend wearing a Natural Yellow Sapphire (Pukhraj) of at least five carats." },
    { start: 24.8, end: 32.5, text: "You should set it in a gold ring and wear it on your index finger on a Thursday morning after purification." },
    { start: 32.5, end: 38.0, text: "Let's track your energy alignment and meet again in two weeks for a follow-up." }
  ];
  const transcriptText = transcriptSegments.map(s => s.text).join(' ');

  const standardTranscript2 = [
    { start: 0.0, end: 6.0, text: "Pranam Meera. Let's look at your concerns regarding stress and mental clarity." },
    { start: 6.0, end: 12.5, text: "Your moon chart shows minor affliction from Rahu, creating restlessness." },
    { start: 12.5, end: 19.0, text: "To align your solar plexus and bring emotional balance, I recommend a natural Rudraksha." },
    { start: 19.0, end: 25.5, text: "Specifically, a five-mukhi Nepal Rudraksha bracelet combined with Amethyst beads." },
    { start: 25.5, end: 30.0, text: "We will review your state in three weeks." }
  ];
  const transcriptText2 = standardTranscript2.map(s => s.text).join(' ');

  // 4. Seed Consultations
  const consultations = [
    {
      customer_id: custIds[0], // Aarav Mehta
      date: '2026-06-12',
      concern: 'Business expansion obstacles & weak Jupiter placement',
      status: 'Follow-Up Required',
      recording_url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
      duration_seconds: 38,
      transcript_text: transcriptText,
      transcript_segments: JSON.stringify(transcriptSegments),
      notes: 'Client is experiencing financial delays. Recommended natural Pukhraj ring set in 18k gold.'
    },
    {
      customer_id: custIds[1], // Meera Sen
      date: '2026-06-11',
      concern: 'Anxiety, sleep disturbances, seeking peace of mind',
      status: 'Completed',
      recording_url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
      duration_seconds: 30,
      transcript_text: transcriptText2,
      transcript_segments: JSON.stringify(standardTranscript2),
      notes: 'Recommended custom 5-mukhi Nepal Rudraksha and Amethyst wellness bracelet.'
    },
    {
      customer_id: custIds[2], // Kabir Kapoor
      date: '2026-06-10',
      concern: 'Career progression delays and office politics',
      status: 'Follow-Up Required',
      recording_url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
      duration_seconds: 24,
      transcript_text: 'Client requested guidance on solar plexus activation. Recommended wearing a Ruby gemstone to boost confidence.',
      transcript_segments: JSON.stringify([]),
      notes: 'Recommended Natural Ruby (Manik) gemstone. Client to report back.'
    },
    {
      customer_id: custIds[3], // Rohan Joshi
      date: '2026-06-08',
      concern: 'Severe obstacles in marriage finalization',
      status: 'Pending',
      recording_url: '',
      duration_seconds: 0,
      transcript_text: '',
      transcript_segments: JSON.stringify([]),
      notes: 'Recommended Shree Yantra for home altar and chanting Jupiter mantras.'
    }
  ];

  const consIds = [];
  for (const c of consultations) {
    const r = await run(
      `INSERT INTO consultations (customer_id, consultant_id, date, concern, status, recording_url, duration_seconds, transcript_text, transcript_segments, notes)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [c.customer_id, cid, c.date, c.concern, c.status, c.recording_url, c.duration_seconds, c.transcript_text, c.transcript_segments, c.notes]
    );
    consIds.push(r.id);
  }

  // 5. Seed Recommendations
  const recommendationsList = [
    {
      consultation_id: consIds[0],
      product_name: 'Natural Yellow Sapphire (Pukhraj)',
      product_type: 'gemstone',
      description: '5.25 Carats Ceylon Yellow Sapphire, oval shape, eye clean, to be set in gold and worn on index finger.'
    },
    {
      consultation_id: consIds[1],
      product_name: 'Clear Quartz & Amethyst Wellness Bracelet',
      product_type: 'bracelet',
      description: 'Custom therapeutic stretch bracelet with natural grade-A amethyst and clear quartz round beads for peace and clarity.'
    },
    {
      consultation_id: consIds[2],
      product_name: 'Natural Ruby (Manik) 4.1 Carats',
      product_type: 'gemstone',
      description: 'Natural unheated Burmese Ruby for career dominance, leadership qualities, and vitality.'
    },
    {
      consultation_id: consIds[3],
      product_name: 'Copper Shree Yantra (6x6 inches)',
      product_type: 'yantra',
      description: 'Gold-polished heavy copper plate Shree Yantra, energized with Vedic rituals, for removing domestic blockages.'
    }
  ];

  for (const r of recommendationsList) {
    await run(
      'INSERT INTO recommendations (consultation_id, product_name, product_type, description) VALUES (?, ?, ?, ?)',
      [r.consultation_id, r.product_name, r.product_type, r.description]
    );
  }

  // 6. Seed Follow-ups
  const followupsList = [
    {
      consultation_id: consIds[0],
      date: '2026-06-26',
      notes: 'Check if Aarav purchased and wore the sapphire, verify energy adaptation and ring comfort.',
      status: 'Pending'
    },
    {
      consultation_id: consIds[1],
      date: '2026-06-18',
      notes: 'Follow-up regarding sleep improvements after wearing the Amethyst bracelet.',
      status: 'Pending'
    },
    {
      consultation_id: consIds[2],
      date: '2026-06-24',
      notes: 'Verify Ruby purchase status and provide date/muhurat for wearing the ring.',
      status: 'Pending'
    }
  ];

  for (const f of followupsList) {
    await run(
      'INSERT INTO followups (consultation_id, date, notes, status) VALUES (?, ?, ?, ?)',
      [f.consultation_id, f.date, f.notes, f.status]
    );
  }

  console.log('Database seeded with 1 user, 5 customers, 4 consultations, 4 recommendations, and 3 follow-ups.');
};

// Start Server
app.listen(PORT, async () => {
  try {
    await initDatabase();
    await seedDatabase();
    console.log(`Server is running in dev mode on http://localhost:${PORT}`);
  } catch (error) {
    console.error('Failed to initialize server:', error);
  }
});
