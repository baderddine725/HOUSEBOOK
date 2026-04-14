import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import bookingService from '../../services/bookingService';
import Loading from '../common/Loading';

const TenantDashboard = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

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

  if (loading) {
    return <Loading />;
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-semibold text-gray-800">Tableau de bord du locataire</h2>
        <Link
          to="/properties"
          className="bg-primary-600 text-white font-medium py-2 px-4 rounded-md hover:bg-primary-700 transition duration-300"
        >
          Explorer les propriétés
        </Link>
      </div>

      <div className="bg-white rounded-lg shadow-md p-6 mb-8">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-semibold text-gray-800">Mes réservations</h3>
          <Link
            to="/bookings"
            className="text-primary-600 hover:text-primary-800 font-medium"
          >
            Voir toutes
          </Link>
        </div>
        {bookings.length === 0 ? (
          <div className="text-center py-8">
            <p className="text-gray-600 mb-4">Vous n'avez aucune réservation pour le moment.</p>
            <Link
              to="/properties"
              className="bg-primary-600 text-white font-medium py-2 px-4 rounded-md hover:bg-primary-700 transition duration-300"
            >
              Explorer les propriétés
            </Link>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Propriété
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Dates
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Prix total
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Statut
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {bookings.map((booking) => (
                  <tr key={booking.id}>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="flex-shrink-0 h-10 w-10">
                          <img
                            className="h-10 w-10 rounded-full object-cover"
                            src={booking.Listing.Property.photos && booking.Listing.Property.photos.length > 0 
                              ? booking.Listing.Property.photos[0] 
                              : 'https://via.placeholder.com/40'}
                            alt={booking.Listing.Property.titre}
                          />
                        </div>
                        <div className="ml-4">
                          <div className="text-sm font-medium text-gray-900">
                            {booking.Listing.Property.titre}
                          </div>
                          <div className="text-sm text-gray-500">
                            {booking.Listing.Property.ville}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {booking.date_debut} - {booking.date_fin}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {booking.Listing.prix_nuit} TND/nuit
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                        booking.statut === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                        booking.statut === 'accepted' ? 'bg-green-100 text-green-800' :
                        booking.statut === 'rejected' ? 'bg-red-100 text-red-800' :
                        'bg-gray-100 text-gray-800'
                      }`}>
                        {booking.statut === 'pending' ? 'En attente' :
                         booking.statut === 'accepted' ? 'Acceptée' :
                         booking.statut === 'rejected' ? 'Refusée' :
                         booking.statut}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <Link
                        to={`/bookings/${booking.id}`}
                        className="text-primary-600 hover:text-primary-900"
                      >
                        Voir
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default TenantDashboard;