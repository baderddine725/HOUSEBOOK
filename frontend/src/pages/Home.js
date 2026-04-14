import React from 'react';
import { Link } from 'react-router-dom';
import PropertyCard from '../components/properties/PropertyCard';
import listingService from '../services/listingService';
import { useState, useEffect } from 'react';
import Loading from '../components/common/Loading';

const Home = () => {
  const [featuredListings, setFeaturedListings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFeaturedListings = async () => {
      try {
        const response = await listingService.getListings({ limit: 6 });
        setFeaturedListings(response.data.data);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching featured listings:', error);
        setLoading(false);
      }
    };

    fetchFeaturedListings();
  }, []);

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary-500 to-primary-700 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Trouvez votre logement idéal en Tunisie
          </h1>
          <p className="text-xl mb-8">
            Découvrez des appartements, des maisons et des villas à louer dans toute la Tunisie
          </p>
          <Link
            to="/properties"
            className="bg-white text-primary-600 font-bold py-3 px-8 rounded-full hover:bg-gray-100 transition duration-300"
          >
            Explorer les propriétés
          </Link>
        </div>
      </section>

      {/* Featured Properties */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Propriétés populaires</h2>
          {loading ? (
            <Loading />
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {featuredListings.map((listing) => (
                <PropertyCard key={listing.id} property={listing} />
              ))}
            </div>
          )}
          <div className="text-center mt-12">
            <Link
              to="/properties"
              className="bg-primary-600 text-white font-bold py-3 px-8 rounded-full hover:bg-primary-700 transition duration-300"
            >
              Voir toutes les propriétés
            </Link>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 bg-gray-100">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Comment ça marche</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-primary-100 rounded-full p-6 w-24 h-24 mx-auto mb-4 flex items-center justify-center">
                <svg className="w-12 h-12 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-2">1. Recherchez</h3>
              <p className="text-gray-600">Parcourez notre sélection de propriétés dans toute la Tunisie</p>
            </div>
            <div className="text-center">
              <div className="bg-primary-100 rounded-full p-6 w-24 h-24 mx-auto mb-4 flex items-center justify-center">
                <svg className="w-12 h-12 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-2">2. Réservez</h3>
              <p className="text-gray-600">Contactez le propriétaire et réservez votre séjour</p>
            </div>
            <div className="text-center">
              <div className="bg-primary-100 rounded-full p-6 w-24 h-24 mx-auto mb-4 flex items-center justify-center">
                <svg className="w-12 h-12 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-2">3. Profitez</h3>
              <p className="text-gray-600">Installez-vous et profitez de votre nouveau logement</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;