import api from './api';

const listingService = {
  // Get all listings
  getListings: (params) => api.get('/annonces', { params }),
  
  // Get listing by ID
  getListing: (id) => api.get(`/annonces/${id}`),
  
  // Create listing
  createListing: (data) => api.post('/annonces', data),
  
  // Update listing
  updateListing: (id, data) => api.put(`/annonces/${id}`, data),
  
  // Delete listing
  deleteListing: (id) => api.delete(`/annonces/${id}`),
};

export default listingService;