import api from './api';

const propertyService = {
  // Get all properties
  getProperties: (params) => api.get('/properties', { params }),
  
  // Get property by ID
  getProperty: (id) => api.get(`/properties/${id}`),
  
  // Create property
  createProperty: (formData) => {
    const data = new FormData();
    Object.keys(formData).forEach(key => {
      if (key === 'photos') {
        formData[key].forEach(photo => {
          data.append('photos', photo);
        });
      } else if (Array.isArray(formData[key])) {
        data.append(key, JSON.stringify(formData[key]));
      } else {
        data.append(key, formData[key]);
      }
    });
    return api.post('/properties', data, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
  },
  
  // Update property
  updateProperty: (id, formData) => {
    const data = new FormData();
    Object.keys(formData).forEach(key => {
      if (key === 'photos') {
        formData[key].forEach(photo => {
          data.append('photos', photo);
        });
      } else if (Array.isArray(formData[key])) {
        data.append(key, JSON.stringify(formData[key]));
      } else {
        data.append(key, formData[key]);
      }
    });
    return api.put(`/properties/${id}`, data, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
  },
  
  // Delete property
  deleteProperty: (id) => api.delete(`/properties/${id}`),
};

export default propertyService;