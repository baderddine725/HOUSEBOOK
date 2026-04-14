import React, { useState, useEffect } from 'react';
import PropertyCard from './PropertyCard';
import PropertyFilter from './PropertyFilter';
import listingService from '../../services/listingService';
import Loading from '../common/Loading';

const PropertyList = () => {
  const [listings, setListings] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    ville: '',
    minPrice: '',
    maxPrice: '',
    type: '',
    chambres: '',
    sortBy: '',
  });

  useEffect(() => {
    const fetchListings = async () => {
      try {
        const response = await listingService.getListings();
        setListings(response.data.data);
        setFiltered(response.data.data);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching listings:', error);
        setLoading(false);
      }
    };

    fetchListings();
  }, []);

  useEffect(() => {
    let result = [...listings];

    // Filter by city
    if (filters.ville) {
      result = result.filter(listing => 
        listing.Property.ville.toLowerCase() === filters.ville.toLowerCase()
      );
    }

    // Filter by price range
    if (filters.minPrice) {
      result = result.filter(listing => listing.prix_nuit >= parseFloat(filters.minPrice));
    }
    if (filters.maxPrice) {
      result = result.filter(listing => listing.prix_nuit <= parseFloat(filters.maxPrice));
    }

    // Filter by property type
    if (filters.type) {
      result = result.filter(listing => listing.Property.type === filters.type);
    }

    // Filter by number of rooms
    if (filters.chambres) {
      result = result.filter(listing => listing.Property.chambres === parseInt(filters.chambres));
    }

    // Sort
    if (filters.sortBy === 'price_asc') {
      result.sort((a, b) => a.prix_nuit - b.prix_nuit);
    } else if (filters.sortBy === 'price_desc') {
      result.sort((a, b) => b.prix_nuit - a.prix_nuit);
    } else if (filters.sortBy === 'date') {
      result.sort((a, b) => new Date(b.date_creation) - new Date(a.date_creation));
    }

    setFiltered(result);
  }, [filters, listings]);

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
  };

  if (loading) {
    return <Loading />;
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-8">Explorer les propriétés en Tunisie</h1>
      
      <div className="flex flex-col lg:flex-row gap-8">
        <div className="lg:w-1/4">
          <PropertyFilter filters={filters} onFilterChange={handleFilterChange} />
        </div>
        
        <div className="lg:w-3/4">
          {filtered.length === 0 ? (
            <div className="bg-white rounded-lg shadow-md p-8 text-center">
              <h3 className="text-xl font-semibold text-gray-700 mb-2">Aucune propriété trouvée</h3>
              <p className="text-gray-500">Essayez d'ajuster vos filtres pour voir plus de résultats.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {filtered.map((listing) => (
                <PropertyCard key={listing.id} property={listing} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PropertyList;