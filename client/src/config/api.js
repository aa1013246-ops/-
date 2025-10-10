// API Configuration
const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';

export const API_ENDPOINTS = {
  HEALTH: `${API_BASE_URL}/health`,
  CONSENT: `${API_BASE_URL}/api/consent`,
  AUTH_GOOGLE: `${API_BASE_URL}/auth/google`,
  AUTH_PAYPAL: `${API_BASE_URL}/auth/paypal`,
  VERIFY: `${API_BASE_URL}/api/verify`,
  REPORT: `${API_BASE_URL}/api/report`,
  LOGOUT: `${API_BASE_URL}/auth/logout`
};

export default API_BASE_URL;
