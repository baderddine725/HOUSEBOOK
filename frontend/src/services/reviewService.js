import api from './api';

const reviewService = {
  // Get reviews for a listing
  getReviews: (listingId) => api.get(`/commentaires/${listingId}`),
  
  // Create review
  createReview: (data) => api.post('/commentaires', data),
  
  // Update review
  updateReview: (id, data) => api.put(`/commentaires/${id}`, data),
  
  // Delete review
  deleteReview: (id) => api.delete(`/commentaires/${id}`),
};

export default reviewService;