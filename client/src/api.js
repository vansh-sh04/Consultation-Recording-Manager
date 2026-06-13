// Pundit Ji API Client Wrapper
const BASE_URL = 'http://localhost:5000/api';

const getHeaders = () => {
  const token = localStorage.getItem('pundit_ji_token');
  const headers = {
    'Content-Type': 'application/json'
  };
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }
  return headers;
};

const handleResponse = async (response) => {
  const text = await response.text();
  let data;
  try {
    data = JSON.parse(text);
  } catch (e) {
    throw new Error(text.substring(0, 100) || 'Server error occurred');
  }
  if (!response.ok) {
    throw new Error(data.error || 'Something went wrong');
  }
  return data;
};

export const api = {
  // Authentication
  login: async (email, password) => {
    const response = await fetch(`${BASE_URL}/auth/login`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify({ email, password })
    });
    const data = await handleResponse(response);
    if (data.token) {
      localStorage.setItem('pundit_ji_token', data.token);
      localStorage.setItem('pundit_ji_user', JSON.stringify(data.user));
    }
    return data;
  },

  register: async (name, email, phone, password) => {
    const response = await fetch(`${BASE_URL}/auth/register`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify({ name, email, phone, password })
    });
    const data = await handleResponse(response);
    if (data.token) {
      localStorage.setItem('pundit_ji_token', data.token);
      localStorage.setItem('pundit_ji_user', JSON.stringify(data.user));
    }
    return data;
  },

  logout: () => {
    localStorage.removeItem('pundit_ji_token');
    localStorage.removeItem('pundit_ji_user');
  },

  getProfile: async () => {
    const response = await fetch(`${BASE_URL}/auth/me`, {
      method: 'GET',
      headers: getHeaders()
    });
    return handleResponse(response);
  },

  updateProfile: async (name) => {
    const response = await fetch(`${BASE_URL}/auth/me`, {
      method: 'PATCH',
      headers: getHeaders(),
      body: JSON.stringify({ name })
    });
    return handleResponse(response);
  },

  // Dashboard Stats
  getStats: async () => {
    const response = await fetch(`${BASE_URL}/dashboard/stats`, {
      method: 'GET',
      headers: getHeaders()
    });
    return handleResponse(response);
  },

  // Customers
  getCustomers: async () => {
    const response = await fetch(`${BASE_URL}/customers`, {
      method: 'GET',
      headers: getHeaders()
    });
    return handleResponse(response);
  },

  createCustomer: async (customerData) => {
    const response = await fetch(`${BASE_URL}/customers`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(customerData)
    });
    return handleResponse(response);
  },

  updateCustomer: async (id, customerData) => {
    const response = await fetch(`${BASE_URL}/customers/${id}`, {
      method: 'PUT',
      headers: getHeaders(),
      body: JSON.stringify(customerData)
    });
    return handleResponse(response);
  },

  deleteCustomer: async (id) => {
    const response = await fetch(`${BASE_URL}/customers/${id}`, {
      method: 'DELETE',
      headers: getHeaders()
    });
    return handleResponse(response);
  },

  // Consultations
  getConsultations: async () => {
    const response = await fetch(`${BASE_URL}/consultations`, {
      method: 'GET',
      headers: getHeaders()
    });
    return handleResponse(response);
  },

  createConsultation: async (consultationData) => {
    const response = await fetch(`${BASE_URL}/consultations`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(consultationData)
    });
    return handleResponse(response);
  },

  updateConsultation: async (id, consultationData) => {
    const response = await fetch(`${BASE_URL}/consultations/${id}`, {
      method: 'PUT',
      headers: getHeaders(),
      body: JSON.stringify(consultationData)
    });
    return handleResponse(response);
  },

  deleteConsultation: async (id) => {
    const response = await fetch(`${BASE_URL}/consultations/${id}`, {
      method: 'DELETE',
      headers: getHeaders()
    });
    return handleResponse(response);
  },

  // Recommendations
  getRecommendations: async () => {
    const response = await fetch(`${BASE_URL}/recommendations`, {
      method: 'GET',
      headers: getHeaders()
    });
    return handleResponse(response);
  },

  createRecommendation: async (recommendationData) => {
    const response = await fetch(`${BASE_URL}/recommendations`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(recommendationData)
    });
    return handleResponse(response);
  },

  deleteRecommendation: async (id) => {
    const response = await fetch(`${BASE_URL}/recommendations/${id}`, {
      method: 'DELETE',
      headers: getHeaders()
    });
    return handleResponse(response);
  },

  // Follow-ups
  getFollowups: async () => {
    const response = await fetch(`${BASE_URL}/followups`, {
      method: 'GET',
      headers: getHeaders()
    });
    return handleResponse(response);
  },

  createFollowup: async (followupData) => {
    const response = await fetch(`${BASE_URL}/followups`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(followupData)
    });
    return handleResponse(response);
  },

  deleteFollowup: async (id) => {
    const response = await fetch(`${BASE_URL}/followups/${id}`, {
      method: 'DELETE',
      headers: getHeaders()
    });
    return handleResponse(response);
  },

  updateFollowupStatus: async (id, status) => {
    const response = await fetch(`${BASE_URL}/followups/${id}`, {
      method: 'PATCH',
      headers: getHeaders(),
      body: JSON.stringify({ status })
    });
    return handleResponse(response);
  }
};
export default api;
