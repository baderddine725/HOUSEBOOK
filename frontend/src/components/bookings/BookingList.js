import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import useAuth from '../../hooks/useAuth';
import bookingService from '../../services/bookingService';
import { formatDate, formatPrice } from '../../utils/helpers';
import Loading from '../common/Loading';

const BookingList = () => {
  const { user } = useAuth();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const response = await bookingService.getBookings();
        setBookings(response.data.data);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching bookings:', error);
        setLoading(false);
      }
    };

    fetchBookings();
  }, []);

  const filteredBookings = bookings.filter(booking => {
    if (filter === 'all') return true;
    return booking.statut === filter;
  });

  if (loading) {
    return <Loading />;
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-800 mb-8">
          {user.role === 'owner' ? 'Réservations reçues' : 'Mes réservations'}
        </h1>

        {/* Filter Tabs */}
        <div className="mb-6 border-b border-gray-200">
          <nav className="-mb-px flex space-x-8">
            {['all', 'pending', 'accepted', 'rejected', 'cancelled', 'completed'].map((status) => (
              <button
                key={status}
                onClick={() => setFilter(status)}
                className={`py-2 px-1 border-b-2 font-medium text-sm ${
                  filter === status
                    ? 'border-primary-500 text-primary-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                {status === 'all' ? 'Toutes' :
                 status === 'pending' ? 'En attente' :
                 status === 'accepted' ? 'Acceptées' :
                 status === 'rejected' ? 'Refusées' :
                 status === 'cancelled' ? 'Annulées' : 'Terminées'}
                <span className="ml-2 bg-gray-100 text-gray-600 py-0.5 px-2.5 rounded-full text-xs">
                  {bookings.filter(b => status === 'all' ? true : b.statut === status).length}
                </span>
              </button>
            ))}
          </nav>
        </div>

        {/* Bookings List */}
        {filteredBookings.length === 0 ? (
          <div className="bg-white rounded-lg shadow-md p-8 text-center">
            <h3 className="text-xl font-semibold text-gray-700 mb-2">
              {filter === 'all' ? 'Aucune réservation' : `Aucune réservation ${filter === 'pending' ? 'en attente' : filter === 'accepted' ? 'acceptée' : filter === 'rejected' ? 'refusée' : filter === 'cancelled' ? 'annulée' : 'terminée'}`}
            </h3>
            <p className="text-gray-500">
              {user.role === 'owner' 
                ? 'Vous n\'avez reçu aucune réservation pour le moment.'
                : 'Vous n\'avez fait aucune réservation pour le moment.'}
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredBookings.map((booking) => (
              <div key={booking.id} className="bg-white rounded-lg shadow-md overflow-hidden">
                <div className="p-6">
                  <div className="flex flex-col md:flex-row md:justify-between md:items-start">
                    {/* Property Info */}
                    <div className="flex mb-4 md:mb-0">
                      <img
                        src={booking.Listing.Property.photos && booking.Listing.Property.photos.length > 0 
                          ? booking.Listing.Property.photos[0] 
                          : '/placeholder-property.jpg'}
                        alt={booking.Listing.Property.titre}
                        className="w-24 h-24 object-cover rounded-lg mr-4"
                      />
                      <div>
                        <h3 className="font-semibold text-lg text-gray-800 mb-1">
                          {booking.Listing.Property.titre}
                        </h3>
                        <p className="text-gray-600 mb-2">
                          {booking.Listing.Property.adresse}, {booking.Listing.Property.ville}
                        </p>
                        <div className="flex items-center text-sm text-gray-500">
                          <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                          </svg>
                          {formatDate(booking.date_debut)} - {formatDate(booking.date_fin)}
                        </div>
                      </div>
                    </div>

                    {/* Status and Actions */}
                    <div className="flex flex-col items-end">
                      <span className={`px-3 py-1 rounded-full text-sm font-medium mb-3 ${
                        booking.statut === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                        booking.statut === 'accepted' ? 'bg-green-100 text-green-800' :
                        booking.statut === 'rejected' ? 'bg-red-100 text-red-800' :
                        booking.statut === 'cancelled' ? 'bg-gray-100 text-gray-800' :
                        'bg-blue-100 text-blue-800'
                      }`}>
                        {booking.statut === 'pending' ? 'En attente' :
                         booking.statut === 'accepted' ? 'Acceptée' :
                         booking.statut === 'rejected' ? 'Refusée' :
                         booking.statut === 'cancelled' ? 'Annulée' :
                         booking.statut === 'completed' ? 'Terminée' : booking.statut}
                      </span>
                      
                      <div className="text-right mb-3">
                        <p className="text-sm text-gray-600">Total</p>
                        <p className="text-lg font-bold text-primary-600">
                          {formatPrice(booking.Listing.prix_nuit * 
                            Math.ceil((new Date(booking.date_fin) - new Date(booking.date_debut)) / (1000 * 60 * 60 * 24))
                          )}
                        </p>
                      </div>

                      <Link
                        to={`/bookings/${booking.id}`}
                        className="bg-primary-600 text-white py-2 px-4 rounded-md hover:bg-primary-700 transition text-sm"
                      >
                        Voir les détails
                      </Link>
                    </div>
                  </div>

                  {/* Tenant/Owner Info */}
                  <div className="mt-4 pt-4 border-t border-gray-200">
                    {user.role === 'owner' ? (
                      <div className="flex items-center">
                        <span className="text-sm text-gray-600 mr-2">Locataire:</span>
                        <span className="font-medium text-gray-800">
                          {booking.tenant.nom} {booking.tenant.prenom}
                        </span>
                        <span className="text-sm text-gray-600 ml-2">({booking.tenant.email})</span>
                      </div>
                    ) : (
                      <div className="flex items-center">
                        <span className="text-sm text-gray-600 mr-2">Propriétaire:</span>
                        <span className="font-medium text-gray-800">
                          {booking.Listing.Property.owner.nom} {booking.Listing.Property.owner.prenom}
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default BookingList;