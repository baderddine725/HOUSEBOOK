import React, { useState, useEffect } from 'react';
import { useParams, useHistory } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import listingService from '../../services/listingService';
import bookingService from '../../services/bookingService';
import reviewService from '../../services/reviewService';
import ReviewForm from '../reviews/ReviewForm';
import ReviewList from '../reviews/ReviewList';
import BookingForm from '../bookings/BookingForm';
import { formatPrice, formatDate, calculateNights, calculateTotalPrice } from '../../utils/helpers';

const PropertyDetail = () => {
  const { id } = useParams();
  const history = useHistory();
  const { user, isAuthenticated } = useAuth();
  const [listing, setListing] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showBookingForm, setShowBookingForm] = useState(false);
  const [bookingSuccess, setBookingSuccess] = useState(false);
  const [reviews, setReviews] = useState([]);
  const [refreshReviews, setRefreshReviews] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const fetchListing = async () => {
      try {
        const response = await listingService.getListing(id);
        setListing(response.data.data);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching listing:', error);
        setLoading(false);
      }
    };

    fetchListing();
  }, [id]);

  useEffect(() => {
    const fetchReviews = async () => {
      try {
        const response = await reviewService.getReviews(id);
        setReviews(response.data.data);
      } catch (error) {
        console.error('Error fetching reviews:', error);
      }
    };

    fetchReviews();
  }, [id, refreshReviews]);

  const handleBookingSubmit = async (bookingData) => {
    try {
      await bookingService.createBooking(bookingData);
      setBookingSuccess(true);
      setShowBookingForm(false);
      setTimeout(() => setBookingSuccess(false), 5000);
    } catch (error) {
      console.error('Error creating booking:', error);
    }
  };

  const handleReviewSubmit = async (reviewData) => {
    try {
      await reviewService.createReview(reviewData);
      setRefreshReviews(!refreshReviews);
    } catch (error) {
      console.error('Error creating review:', error);
    }
  };

  const nextImage = () => {
    if (listing && listing.Property.photos && listing.Property.photos.length > 0) {
      setCurrentImageIndex((prevIndex) => 
        prevIndex === listing.Property.photos.length - 1 ? 0 : prevIndex + 1
      );
    }
  };

  const prevImage = () => {
    if (listing && listing.Property.photos && listing.Property.photos.length > 0) {
      setCurrentImageIndex((prevIndex) => 
        prevIndex === 0 ? listing.Property.photos.length - 1 : prevIndex - 1
      );
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  if (!listing) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="bg-white rounded-lg shadow-md p-8 text-center">
          <h3 className="text-xl font-semibold text-gray-700 mb-2">Propriété non trouvée</h3>
          <p className="text-gray-500 mb-4">La propriété que vous cherchez n'existe pas ou a été supprimée.</p>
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
    prix_nuit,
    Property: {
      titre,
      description,
      photos,
      adresse,
      ville,
      code_postal,
      chambres,
      salles_de_bain,
      superficie,
      type,
      equipements,
      regles,
      owner,
    },
  } = listing;

  const isOwner = isAuthenticated && user.id === owner.id;
  const hasReviewed = isAuthenticated && reviews.some(review => review.user_id === user.id);
  const currentPhoto = photos && photos.length > 0 ? photos[currentImageIndex] : '/placeholder-property.jpg';

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        {/* Image Gallery */}
        <div className="relative h-96 md:h-[500px]">
          <img
            src={currentPhoto}
            alt={titre}
            className="w-full h-full object-cover"
          />
          
          {photos && photos.length > 1 && (
            <>
              <button
                onClick={prevImage}
                className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-70 hover:bg-opacity-90 rounded-full p-2"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <button
                onClick={nextImage}
                className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-70 hover:bg-opacity-90 rounded-full p-2"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </>
          )}
          
          {photos && photos.length > 1 && (
            <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
              {photos.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentImageIndex(index)}
                  className={`w-3 h-3 rounded-full ${
                    index === currentImageIndex ? 'bg-white' : 'bg-white bg-opacity-50'
                  }`}
                />
              ))}
            </div>
          )}
        </div>

        <div className="p-6">
          <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-6">
            <div className="mb-4 md:mb-0">
              <h1 className="text-2xl md:text-3xl font-bold text-gray-800 mb-2">{titre}</h1>
              <p className="text-gray-600 flex items-center">
                <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                {adresse}, {ville}, {code_postal}
              </p>
            </div>
            <div className="text-right">
              <p className="text-2xl font-bold text-primary-600">{formatPrice(prix_nuit)}<span className="text-sm font-normal text-gray-600">/nuit</span></p>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            <div className="flex items-center">
              <svg className="w-5 h-5 mr-2 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
              </svg>
              <span className="text-gray-700 capitalize">{type === 'apartment' ? 'Appartement' : type === 'house' ? 'Maison' : type === 'villa' ? 'Villa' : 'Studio'}</span>
            </div>
            <div className="flex items-center">
              <svg className="w-5 h-5 mr-2 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
              </svg>
              <span className="text-gray-700">{chambres} {chambres === 1 ? 'chambre' : 'chambres'}</span>
            </div>
            <div className="flex items-center">
              <svg className="w-5 h-5 mr-2 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              <span className="text-gray-700">{salles_de_bain} {salles_de_bain === 1 ? 'salle de bain' : 'salles de bain'}</span>
            </div>
            {superficie && (
              <div className="flex items-center">
                <svg className="w-5 h-5 mr-2 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
                </svg>
                <span className="text-gray-700">{superficie} m²</span>
              </div>
            )}
          </div>

          <div className="mb-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-3">Description</h2>
            <p className="text-gray-600 whitespace-pre-line">{description}</p>
          </div>

          {equipements && equipements.length > 0 && (
            <div className="mb-6">
              <h2 className="text-xl font-semibold text-gray-800 mb-3">Équipements</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                {equipements.map((amenity, index) => (
                  <div key={index} className="flex items-center">
                    <svg className="w-4 h-4 mr-2 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-gray-700">{amenity}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {regles && (
            <div className="mb-6">
              <h2 className="text-xl font-semibold text-gray-800 mb-3">Règles de la maison</h2>
              <p className="text-gray-600 whitespace-pre-line">{regles}</p>
            </div>
          )}

          <div className="mb-6 p-4 bg-gray-50 rounded-lg">
            <h2 className="text-xl font-semibold text-gray-800 mb-3">Propriétaire: {owner.nom} {owner.prenom}</h2>
            <div className="flex items-center">
              {owner.photo ? (
                <img
                  src={owner.photo}
                  alt={`${owner.nom} ${owner.prenom}`}
                  className="w-12 h-12 rounded-full mr-3"
                />
              ) : (
                <div className="w-12 h-12 bg-gray-300 rounded-full mr-3 flex items-center justify-center">
                  <span className="text-gray-600 font-semibold">
                    {owner.nom.charAt(0)}{owner.prenom.charAt(0)}
                  </span>
                </div>
              )}
              <div>
                <p className="text-gray-700">Membre depuis {formatDate(owner.createdAt || new Date())}</p>
                <p className="text-gray-600">{owner.email}</p>
                {owner.telephone && <p className="text-gray-600">{owner.telephone}</p>}
              </div>
            </div>
          </div>

          {/* Booking Section */}
          {!isOwner && isAuthenticated && user.role === 'tenant' && (
            <div className="mb-6">
              {!showBookingForm ? (
                <button
                  onClick={() => setShowBookingForm(true)}
                  className="w-full bg-primary-600 text-white py-3 px-4 rounded-md hover:bg-primary-700 transition"
                >
                  Réserver cette propriété
                </button>
              ) : (
                <BookingForm
                  listingId={listing.id}
                  pricePerNight={prix_nuit}
                  onSubmit={handleBookingSubmit}
                  onCancel={() => setShowBookingForm(false)}
                />
              )}
              {bookingSuccess && (
                <div className="mt-4 p-4 bg-green-100 border border-green-400 text-green-700 rounded">
                  Votre demande de réservation a été envoyée avec succès! Le propriétaire l'examinera et vous répondra.
                </div>
              )}
            </div>
          )}

          {/* Reviews Section */}
          <div className="mb-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-3">Avis</h2>
            {reviews.length > 0 ? (
              <ReviewList reviews={reviews} />
            ) : (
              <p className="text-gray-600">Aucun avis pour le moment.</p>
            )}
            
            {isAuthenticated && user.role === 'tenant' && !isOwner && !hasReviewed && (
              <div className="mt-6">
                <h3 className="text-lg font-medium text-gray-800 mb-3">Laisser un avis</h3>
                <ReviewForm
                  listingId={listing.id}
                  onSubmit={handleReviewSubmit}
                />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PropertyDetail;