import React, { useState, useEffect } from 'react';
import { useParams, useHistory } from 'react-router-dom';
import useAuth from '../../hooks/useAuth';
import bookingService from '../../services/bookingService';
import { formatDate, calculateNights, calculateTotalPrice, formatPrice } from '../../utils/helpers';
import Loading from '../common/Loading';

const BookingDetail = () => {
  const { id } = useParams();
  const history = useHistory();
  const { user } = useAuth();
  const [booking, setBooking] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [updating, setUpdating] = useState(false);

  useEffect(() => {
    const fetchBooking = async () => {
      try {
        const response = await bookingService.getBooking(id);
        setBooking(response.data.data);
        setLoading(false);
      } catch (err) {
        setError(err.response?.data?.error || 'Failed to fetch booking details');
        setLoading(false);
      }
    };

    fetchBooking();
  }, [id]);

  const handleStatusUpdate = async (newStatus) => {
    setUpdating(true);
    try {
      await bookingService.updateBooking(id, { statut: newStatus });
      setBooking({ ...booking, statut: newStatus });
      setUpdating(false);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to update booking');
      setUpdating(false);
    }
  };

  if (loading) {
    return <Loading />;
  }

  if (error) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
          {error}
        </div>
      </div>
    );
  }

  if (!booking) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="bg-white rounded-lg shadow-md p-8 text-center">
          <h3 className="text-xl font-semibold text-gray-700 mb-2">Réservation non trouvée</h3>
          <p className="text-gray-500 mb-4">La réservation que vous cherchez n'existe pas.</p>
          <button
            onClick={() => history.goBack()}
            className="bg-primary-600 text-white py-2 px-4 rounded-md hover:bg-primary-700 transition"
          >
            Retour
          </button>
        </div>
      </div>
    );
  }

  const {
    date_debut,
    date_fin,
    statut,
    message,
    date_creation,
    Listing: {
      prix_nuit,
      Property: {
        titre,
        photos,
        adresse,
        ville,
      },
    },
    tenant,
  } = booking;

  const nights = calculateNights(date_debut, date_fin);
  const totalPrice = calculateTotalPrice(prix_nuit, date_debut, date_fin);
  const isOwner = user.role === 'owner' && user.id !== tenant.id;
  const isTenant = user.role === 'tenant' && user.id === tenant.id;

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          {/* Header */}
          <div className="bg-primary-600 text-white p-6">
            <h1 className="text-2xl font-bold mb-2">Détails de la réservation</h1>
            <div className="flex items-center">
              <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                statut === 'pending' ? 'bg-yellow-500 text-white' :
                statut === 'accepted' ? 'bg-green-500 text-white' :
                statut === 'rejected' ? 'bg-red-500 text-white' :
                statut === 'cancelled' ? 'bg-gray-500 text-white' :
                'bg-blue-500 text-white'
              }`}>
                {statut === 'pending' ? 'En attente' :
                 statut === 'accepted' ? 'Acceptée' :
                 statut === 'rejected' ? 'Refusée' :
                 statut === 'cancelled' ? 'Annulée' :
                 statut === 'completed' ? 'Terminée' : statut}
              </span>
            </div>
          </div>

          <div className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Property Information */}
              <div>
                <h2 className="text-xl font-semibold text-gray-800 mb-4">Propriété</h2>
                <div className="flex mb-4">
                  <img
                    src={photos && photos.length > 0 ? photos[0] : '/placeholder-property.jpg'}
                    alt={titre}
                    className="w-24 h-24 object-cover rounded-lg mr-4"
                  />
                  <div>
                    <h3 className="font-medium text-gray-800">{titre}</h3>
                    <p className="text-gray-600">{adresse}, {ville}</p>
                    <p className="text-primary-600 font-medium">{formatPrice(prix_nuit)}/nuit</p>
                  </div>
                </div>

                {/* Booking Information */}
                <h2 className="text-xl font-semibold text-gray-800 mb-4">Informations de réservation</h2>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Date d'arrivée:</span>
                    <span className="font-medium">{formatDate(date_debut)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Date de départ:</span>
                    <span className="font-medium">{formatDate(date_fin)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Nombre de nuits:</span>
                    <span className="font-medium">{nights}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Prix total:</span>
                    <span className="font-bold text-lg">{formatPrice(totalPrice)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Date de réservation:</span>
                    <span className="font-medium">{formatDate(date_creation)}</span>
                  </div>
                </div>

                {/* Message */}
                {message && (
                  <div className="mt-4">
                    <h3 className="font-medium text-gray-800 mb-2">Message du locataire:</h3>
                    <p className="text-gray-600 bg-gray-50 p-3 rounded-md">{message}</p>
                  </div>
                )}
              </div>

              {/* User Information */}
              <div>
                <h2 className="text-xl font-semibold text-gray-800 mb-4">
                  {isOwner ? 'Informations du locataire' : 'Vos informations'}
                </h2>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <div className="flex items-center mb-3">
                    {tenant.photo ? (
                      <img
                        src={tenant.photo}
                        alt={`${tenant.nom} ${tenant.prenom}`}
                        className="w-12 h-12 rounded-full mr-3"
                      />
                    ) : (
                      <div className="w-12 h-12 bg-gray-300 rounded-full mr-3 flex items-center justify-center">
                        <span className="text-gray-600 font-semibold">
                          {tenant.nom.charAt(0)}{tenant.prenom.charAt(0)}
                        </span>
                      </div>
                    )}
                    <div>
                      <h3 className="font-medium text-gray-800">
                        {tenant.nom} {tenant.prenom}
                      </h3>
                      <p className="text-gray-600">{tenant.email}</p>
                      {tenant.telephone && <p className="text-gray-600">{tenant.telephone}</p>}
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="mt-6">
                  {isOwner && statut === 'pending' && (
                    <div className="space-y-3">
                      <button
                        onClick={() => handleStatusUpdate('accepted')}
                        disabled={updating}
                        className="w-full bg-green-600 text-white py-2 px-4 rounded-md hover:bg-green-700 transition disabled:opacity-50"
                      >
                        {updating ? 'Traitement...' : 'Accepter la réservation'}
                      </button>
                      <button
                        onClick={() => handleStatusUpdate('rejected')}
                        disabled={updating}
                        className="w-full bg-red-600 text-white py-2 px-4 rounded-md hover:bg-red-700 transition disabled:opacity-50"
                      >
                        {updating ? 'Traitement...' : 'Refuser la réservation'}
                      </button>
                    </div>
                  )}

                  {isTenant && (statut === 'pending' || statut === 'accepted') && (
                    <button
                      onClick={() => handleStatusUpdate('cancelled')}
                      disabled={updating}
                      className="w-full bg-gray-600 text-white py-2 px-4 rounded-md hover:bg-gray-700 transition disabled:opacity-50"
                    >
                      {updating ? 'Traitement...' : 'Annuler la réservation'}
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Back Button */}
            <div className="mt-8">
              <button
                onClick={() => history.goBack()}
                className="bg-gray-200 text-gray-800 py-2 px-4 rounded-md hover:bg-gray-300 transition"
              >
                Retour
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookingDetail;