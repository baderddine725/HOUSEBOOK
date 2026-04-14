import api from './api';

const bookingService = {
  // Get all bookings for user
  getBookings: () => api.get('/offres'),
  
  // Get booking by ID
  getBooking: (id) => api.get(`/offres/${id}`),
  
  // Create booking
  createBooking: (data) => api.post('/offres', data),
  
  // Update booking
  updateBooking: (id, data) => api.put(`/offres/${id}`, data),
};

export default bookingService;