import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import propertyService from '../../services/propertyService';
import listingService from '../../services/listingService';
import bookingService from '../../services/bookingService';
import Loading from '../common/Loading';

const OwnerDashboard = () => {
  const [properties, setProperties] = useState([]);
  const [listings, setListings] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const propertiesRes = await propertyService.getProperties();
        const listingsRes = await listingService.getListings();
        const bookingsRes = await bookingService.getBookings();
        
        setProperties(propertiesRes.data.data);
        setListings(listingsRes.data.data);
        setBookings(bookingsRes.data.data);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching dashboard data:', error);
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return <Loading />;
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-semibold text-gray-800">Tableau de bord du propriétaire</h2>
        <Link
          to="/properties/new"
          className="bg-primary-600 text-white font-medium py-2 px-4 rounded-md hover:bg-primary-700 transition duration-300"
        >
          Ajouter une propriété
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-lg font-semibold text-gray-700 mb-2">Propriétés</h3>
          <p className="text-3xl font-bold text-primary-600">{properties.length}</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-lg font-semibold text-gray-700 mb-2">Annonces actives</h3>
          <p className="text-3xl font-bold text-primary-600">{listings.length}</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-lg font-semibold text-gray-700 mb-2">Réservations</h3>
          <p className="text-3xl font-bold text-primary-600">{bookings.length}</p>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-semibold text-gray-800">Réservations récentes</h3>
          <Link
            to="/bookings"
            className="text-primary-600 hover:text-primary-800 font-medium"
          >
            Voir toutes
          </Link>
        </div>
        {bookings.length === 0 ? (
          <p className="text-gray-600">Vous n'avez aucune réservation pour le moment.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Propriété
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Locataire
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Dates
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
                {bookings.slice(0, 5).map((booking) => (
                  <tr key={booking.id}>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {booking.Listing.Property.titre}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {booking.tenant.nom} {booking.tenant.prenom}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {booking.date_debut} - {booking.date_fin}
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
                        className="text-primary-600 hover:text-primary-900 mr-3"
                      >
                        Voir
                      </Link>
                      {booking.statut === 'pending' && (
                        <>
                          <button className="text-green-600 hover:text-green-900 mr-3">
                            Accepter
                          </button>
                          <button className="text-red-600 hover:text-red-900">
                            Refuser
                          </button>
                        </>
                      )}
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

export default OwnerDashboard;