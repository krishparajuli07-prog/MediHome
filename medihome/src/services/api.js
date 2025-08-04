const API_BASE_URL = 'http://localhost:5000/api';

// Helper function to get auth token from localStorage
const getAuthToken = () => localStorage.getItem('token');

// Helper function to set auth headers
const getAuthHeaders = () => ({
  'Content-Type': 'application/json',
  'Authorization': `Bearer ${getAuthToken()}`
});

// Generic API request function
const apiRequest = async (endpoint, options = {}) => {
  try {
    const url = `${API_BASE_URL}${endpoint}`;
    const config = {
      headers: getAuthHeaders(),
      ...options
    };

    const response = await fetch(url, config);
    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.msg || 'Something went wrong');
    }

    return data;
  } catch (error) {
    console.error('API Error:', error);
    throw error;
  }
};

// Authentication API calls
export const authAPI = {
  register: async (userData) => {
    return apiRequest('/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(userData)
    });
  },

  login: async (credentials) => {
    const response = await apiRequest('/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(credentials)
    });
    
    // Store token and user data
    localStorage.setItem('token', response.token);
    localStorage.setItem('user', JSON.stringify(response.user));
    
    return response;
  },

  logout: () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  },

  getCurrentUser: () => {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
  },

  isAuthenticated: () => {
    return !!localStorage.getItem('token');
  }
};

// User API calls
export const userAPI = {
  getProfile: () => apiRequest('/users/profile'),
  updateProfile: (userData) => apiRequest('/users/profile', {
    method: 'PUT',
    body: JSON.stringify(userData)
  }),
  getAllUsers: () => apiRequest('/users')
};

// Booking API calls
export const bookingAPI = {
  createBooking: (bookingData) => apiRequest('/bookings', {
    method: 'POST',
    body: JSON.stringify(bookingData)
  }),
  getUserBookings: () => apiRequest('/bookings/user'),
  getAllBookings: () => apiRequest('/bookings'),
  updateBooking: (id, bookingData) => apiRequest(`/bookings/${id}`, {
    method: 'PUT',
    body: JSON.stringify(bookingData)
  }),
  deleteBooking: (id) => apiRequest(`/bookings/${id}`, {
    method: 'DELETE'
  })
};

// Service API calls
export const serviceAPI = {
  getAllServices: () => apiRequest('/services'),
  getService: (id) => apiRequest(`/services/${id}`),
  createService: (serviceData) => apiRequest('/services', {
    method: 'POST',
    body: JSON.stringify(serviceData)
  }),
  updateService: (id, serviceData) => apiRequest(`/services/${id}`, {
    method: 'PUT',
    body: JSON.stringify(serviceData)
  }),
  deleteService: (id) => apiRequest(`/services/${id}`, {
    method: 'DELETE'
  })
};

// Feedback API calls
export const feedbackAPI = {
  submitFeedback: (feedbackData) => apiRequest('/feedback', {
    method: 'POST',
    body: JSON.stringify(feedbackData)
  }),
  getFeedback: () => apiRequest('/feedback'),
  getAllFeedback: () => apiRequest('/feedback/all')
};

// Notification API calls
export const notificationAPI = {
  getUserNotifications: () => apiRequest('/notifications'),
  markAsRead: (id) => apiRequest(`/notifications/${id}/read`, {
    method: 'PUT'
  }),
  deleteNotification: (id) => apiRequest(`/notifications/${id}`, {
    method: 'DELETE'
  })
};

export default {
  auth: authAPI,
  user: userAPI,
  booking: bookingAPI,
  service: serviceAPI,
  feedback: feedbackAPI,
  notification: notificationAPI
}; 