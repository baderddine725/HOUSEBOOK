import React from 'react';
import { Link } from 'react-router-dom';
import { formatPrice, truncateText, getAverageRating } from '../../utils/helpers';

const PropertyCard = ({ property }) => {
  const {
    id,
    prix_nuit,
    Property: {
      titre,
      photos,
      ville,
      chambres,
      type,
      superficie,
    },
    Reviews,
  } = property;

  const averageRating = getAverageRating(Reviews);
  const mainPhoto = photos && photos.length > 0 ? photos[0] : '/placeholder-property.jpg';

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden transition-transform duration-300 hover:shadow-lg hover:-translate-y-1">
      <Link to={`/properties/${id}`}>
        <div className="relative h-48 overflow-hidden">
          <img
            src={mainPhoto}
            alt={titre}
            className="w-full h-full object-cover"
          />
          {averageRating > 0 && (
            <div className="absolute top-2 right-2 bg-white bg-opacity-90 rounded-full px-2 py-1 flex items-center">
              <svg className="w-4 h-4 text-yellow-500 mr-1" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
              <span className="text-sm font-medium">{averageRating}</span>
            </div>
          )}
        </div>
      </Link>
      <div className="p-4">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-lg font-semibold text-gray-800">{truncateText(titre, 30)}</h3>
          <span className="text-primary-600 font-bold">{formatPrice(prix_nuit)}/nuit</span>
        </div>
        <p className="text-gray-600 text-sm mb-2">{ville}</p>
        <div className="flex items-center text-gray-500 text-sm">
          <span className="capitalize">{type}</span>
          <span className="mx-2">•</span>
          <span>{chambres} {chambres === 1 ? 'chambre' : 'chambres'}</span>
          {superficie && (
            <>
              <span className="mx-2">•</span>
              <span>{superficie} m²</span>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default PropertyCard;