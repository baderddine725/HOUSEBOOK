import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { useHistory } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import propertyService from '../../services/propertyService';
import listingService from '../../services/listingService';
import { PROPERTY_TYPES, TUNISIAN_CITIES, AMENITIES } from '../../utils/constants';

const PropertyForm = ({ propertyId, listingId }) => {
  const { user } = useAuth();
  const history = useHistory();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [photos, setPhotos] = useState([]);
  const [amenities, setAmenities] = useState([]);
  const [step, setStep] = useState(1);
  const [propertyData, setPropertyData] = useState(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
    setValue,
  } = useForm();

  const pricePerNight = watch('prix_nuit');
  const availabilityStart = watch('disponibilite_debut');
  const availabilityEnd = watch('disponibilite_fin');

  useEffect(() => {
    if (propertyId) {
      // Fetch existing property data if editing
      // This would be implemented in a real application
    }
  }, [propertyId]);

  const handlePhotoChange = (e) => {
    const files = Array.from(e.target.files);
    setPhotos([...photos, ...files]);
  };

  const handleRemovePhoto = (index) => {
    const newPhotos = [...photos];
    newPhotos.splice(index, 1);
    setPhotos(newPhotos);
  };

  const handleAmenityToggle = (amenity) => {
    if (amenities.includes(amenity)) {
      setAmenities(amenities.filter(a => a !== amenity));
    } else {
      setAmenities([...amenities, amenity]);
    }
  };

  const onSubmitProperty = async (data) => {
    setLoading(true);
    setError('');
    
    try {
      const formData = {
        ...data,
        photos: photos.map(photo => photo.name), // In a real app, these would be uploaded
        equipements: amenities,
      };
      
      const response = await propertyService.createProperty(formData);
      setPropertyData(response.data.data);
      setStep(2);
      setLoading(false);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to create property');
      setLoading(false);
    }
  };

  const onSubmitListing = async (data) => {
    setLoading(true);
    setError('');
    
    try {
      const listingData = {
        ...data,
        property_id: propertyData.id,
      };
      
      await listingService.createListing(listingData);
      setSuccess('Property and listing created successfully!');
      setLoading(false);
      
      setTimeout(() => {
        history.push('/dashboard');
      }, 2000);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to create listing');
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-800 mb-8">
          {propertyId ? 'Edit Property' : 'List Your Property'}
        </h1>
        
        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative mb-6">
            <span className="block sm:inline">{error}</span>
          </div>
        )}
        
        {success && (
          <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded relative mb-6">
            <span className="block sm:inline">{success}</span>
          </div>
        )}
        
        {/* Progress Indicator */}
        <div className="mb-8">
          <div className="flex items-center">
            <div className={`flex items-center justify-center w-10 h-10 rounded-full ${step >= 1 ? 'bg-primary-600 text-white' : 'bg-gray-300 text-gray-600'}`}>
              1
            </div>
            <div className={`w-full h-1 ${step >= 2 ? 'bg-primary-600' : 'bg-gray-300'}`}></div>
            <div className={`flex items-center justify-center w-10 h-10 rounded-full ${step >= 2 ? 'bg-primary-600 text-white' : 'bg-gray-300 text-gray-600'}`}>
              2
            </div>
          </div>
          <div className="flex justify-between mt-2">
            <span className="text-sm text-gray-600">Property Details</span>
            <span className="text-sm text-gray-600">Listing Information</span>
          </div>
        </div>
        
        {step === 1 && (
          <form onSubmit={handleSubmit(onSubmitProperty)} className="space-y-6">
            <div>
              <h2 className="text-xl font-semibold text-gray-800 mb-4">Basic Information</h2>
              
              <div className="mb-4">
                <label htmlFor="titre" className="block text-sm font-medium text-gray-700 mb-1">
                  Property Title *
                </label>
                <input
                  {...register('titre', { required: 'Property title is required' })}
                  type="text"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-primary-500 focus:border-primary-500"
                  placeholder="e.g., Beautiful Apartment in Tunis"
                />
                {errors.titre && (
                  <p className="text-red-500 text-xs mt-1">{errors.titre.message}</p>
                )}
              </div>
              
              <div className="mb-4">
                <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-1">
                  Description *
                </label>
                <textarea
                  {...register('description', { required: 'Description is required' })}
                  rows="5"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-primary-500 focus:border-primary-500"
                  placeholder="Describe your property..."
                ></textarea>
                {errors.description && (
                  <p className="text-red-500 text-xs mt-1">{errors.description.message}</p>
                )}
              </div>
              
              <div className="mb-4">
                <label htmlFor="type" className="block text-sm font-medium text-gray-700 mb-1">
                  Property Type *
                </label>
                <select
                  {...register('type', { required: 'Property type is required' })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-primary-500 focus:border-primary-500"
                >
                  <option value="">Select a type</option>
                  {PROPERTY_TYPES.map((type) => (
                    <option key={type.value} value={type.value}>
                      {type.label}
                    </option>
                  ))}
                </select>
                {errors.type && (
                  <p className="text-red-500 text-xs mt-1">{errors.type.message}</p>
                )}
              </div>
            </div>
            
            <div>
              <h2 className="text-xl font-semibold text-gray-800 mb-4">Location</h2>
              
              <div className="mb-4">
                <label htmlFor="adresse" className="block text-sm font-medium text-gray-700 mb-1">
                  Address *
                </label>
                <input
                  {...register('adresse', { required: 'Address is required' })}
                  type="text"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-primary-500 focus:border-primary-500"
                  placeholder="Street address"
                />
                {errors.adresse && (
                  <p className="text-red-500 text-xs mt-1">{errors.adresse.message}</p>
                )}
              </div>
              
              <div className="mb-4">
                <label htmlFor="ville" className="block text-sm font-medium text-gray-700 mb-1">
                  City *
                </label>
                <select
                  {...register('ville', { required: 'City is required' })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-primary-500 focus:border-primary-500"
                >
                  <option value="">Select a city</option>
                  {TUNISIAN_CITIES.map((city) => (
                    <option key={city} value={city}>
                      {city}
                    </option>
                  ))}
                </select>
                {errors.ville && (
                  <p className="text-red-500 text-xs mt-1">{errors.ville.message}</p>
                )}
              </div>
              
              <div className="mb-4">
                <label htmlFor="code_postal" className="block text-sm font-medium text-gray-700 mb-1">
                  Postal Code
                </label>
                <input
                  {...register('code_postal')}
                  type="text"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-primary-500 focus:border-primary-500"
                  placeholder="Postal code"
                />
              </div>
            </div>
            
            <div>
              <h2 className="text-xl font-semibold text-gray-800 mb-4">Property Details</h2>
              
              <div className="mb-4">
                <label htmlFor="chambres" className="block text-sm font-medium text-gray-700 mb-1">
                  Bedrooms *
                </label>
                <input
                  {...register('chambres', { required: 'Number of bedrooms is required' })}
                  type="number"
                  min="1"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-primary-500 focus:border-primary-500"
                  placeholder="Number of bedrooms"
                />
                {errors.chambres && (
                  <p className="text-red-500 text-xs mt-1">{errors.chambres.message}</p>
                )}
              </div>
              
              <div className="mb-4">
                <label htmlFor="salles_de_bain" className="block text-sm font-medium text-gray-700 mb-1">
                  Bathrooms *
                </label>
                <input
                  {...register('salles_de_bain', { required: 'Number of bathrooms is required' })}
                  type="number"
                  min="1"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-primary-500 focus:border-primary-500"
                  placeholder="Number of bathrooms"
                />
                {errors.salles_de_bain && (
                  <p className="text-red-500 text-xs mt-1">{errors.salles_de_bain.message}</p>
                )}
              </div>
              
              <div className="mb-4">
                <label htmlFor="superficie" className="block text-sm font-medium text-gray-700 mb-1">
                  Size (m²)
                </label>
                <input
                  {...register('superficie')}
                  type="number"
                  min="1"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-primary-500 focus:border-primary-500"
                  placeholder="Property size in square meters"
                />
              </div>
            </div>
            
            <div>
              <h2 className="text-xl font-semibold text-gray-800 mb-4">Photos</h2>
              
              <div className="mb-4">
                <label htmlFor="photos" className="block text-sm font-medium text-gray-700 mb-1">
                  Property Photos
                </label>
                <input
                  type="file"
                  multiple
                  accept="image/*"
                  onChange={handlePhotoChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-primary-500 focus:border-primary-500"
                />
                <p className="text-sm text-gray-500 mt-1">Upload up to 10 photos (JPG, PNG, GIF)</p>
              </div>
              
              {photos.length > 0 && (
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                  {photos.map((photo, index) => (
                    <div key={index} className="relative">
                      <img
                        src={URL.createObjectURL(photo)}
                        alt={`Property photo ${index + 1}`}
                        className="w-full h-32 object-cover rounded-md"
                      />
                      <button
                        type="button"
                        onClick={() => handleRemovePhoto(index)}
                        className="absolute top-1 right-1 bg-red-500 text-white rounded-full p-1 hover:bg-red-600"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
            
            <div>
              <h2 className="text-xl font-semibold text-gray-800 mb-4">Amenities</h2>
              
              <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                {AMENITIES.map((amenity) => (
                  <div key={amenity} className="flex items-center">
                    <input
                      type="checkbox"
                      id={`amenity-${amenity}`}
                      checked={amenities.includes(amenity)}
                      onChange={() => handleAmenityToggle(amenity)}
                      className="mr-2"
                    />
                    <label htmlFor={`amenity-${amenity}`} className="text-sm text-gray-700">
                      {amenity}
                    </label>
                  </div>
                ))}
              </div>
            </div>
            
            <div>
              <h2 className="text-xl font-semibold text-gray-800 mb-4">House Rules</h2>
              
              <div className="mb-4">
                <label htmlFor="regles" className="block text-sm font-medium text-gray-700 mb-1">
                  House Rules
                </label>
                <textarea
                  {...register('regles')}
                  rows="4"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-primary-500 focus:border-primary-500"
                  placeholder="Specify any rules or restrictions for guests"
                ></textarea>
              </div>
            </div>
            
            <div className="flex justify-end">
              <button
                type="submit"
                disabled={loading}
                className="bg-primary-600 text-white py-2 px-6 rounded-md hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 disabled:opacity-50"
              >
                {loading ? 'Saving...' : 'Continue to Listing Details'}
              </button>
            </div>
          </form>
        )}
        
        {step === 2 && (
          <form onSubmit={handleSubmit(onSubmitListing)} className="space-y-6">
            <div>
              <h2 className="text-xl font-semibold text-gray-800 mb-4">Listing Information</h2>
              
              <div className="mb-4">
                <label htmlFor="prix_nuit" className="block text-sm font-medium text-gray-700 mb-1">
                  Price per Night (TND) *
                </label>
                <input
                  {...register('prix_nuit', { required: 'Price is required' })}
                  type="number"
                  min="1"
                  step="0.01"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-primary-500 focus:border-primary-500"
                  placeholder="Price per night in Tunisian Dinars"
                />
                {errors.prix_nuit && (
                  <p className="text-red-500 text-xs mt-1">{errors.prix_nuit.message}</p>
                )}
              </div>
              
              <div className="mb-4">
                <label htmlFor="disponibilite_debut" className="block text-sm font-medium text-gray-700 mb-1">
                  Available From
                </label>
                <input
                  {...register('disponibilite_debut')}
                  type="date"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-primary-500 focus:border-primary-500"
                />
              </div>
              
              <div className="mb-4">
                <label htmlFor="disponibilite_fin" className="block text-sm font-medium text-gray-700 mb-1">
                  Available Until
                </label>
                <input
                  {...register('disponibilite_fin')}
                  type="date"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-primary-500 focus:border-primary-500"
                />
              </div>
            </div>
            
            <div className="flex justify-between">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="bg-gray-200 text-gray-800 py-2 px-6 rounded-md hover:bg-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2"
              >
                Back
              </button>
              <button
                type="submit"
                disabled={loading}
                className="bg-primary-600 text-white py-2 px-6 rounded-md hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 disabled:opacity-50"
              >
                {loading ? 'Creating Listing...' : 'Create Listing'}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

export default PropertyForm;