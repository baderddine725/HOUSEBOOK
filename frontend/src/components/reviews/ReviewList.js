import React from 'react';
import { formatDate } from '../../utils/helpers';

const ReviewList = ({ reviews }) => {
  return (
    <div className="space-y-4">
      {reviews.map((review) => (
        <div key={review.id} className="bg-gray-50 p-4 rounded-lg">
          <div className="flex items-center mb-2">
            {review.User.photo ? (
              <img
                src={review.User.photo}
                alt={`${review.User.nom} ${review.User.prenom}`}
                className="w-10 h-10 rounded-full mr-3"
              />
            ) : (
              <div className="w-10 h-10 bg-gray-300 rounded-full mr-3 flex items-center justify-center">
                <span className="text-gray-600 font-semibold">
                  {review.User.nom.charAt(0)}{review.User.prenom.charAt(0)}
                </span>
              </div>
            )}
            <div>
              <h4 className="font-medium text-gray-800">
                {review.User.nom} {review.User.prenom}
              </h4>
              <div className="flex items-center">
                <div className="flex mr-2">
                  {[1, 2, 3, 4, 5].map((value) => (
                    <svg
                      key={value}
                      className="w-4 h-4"
                      fill={value <= review.note ? '#FCD34D' : '#E5E7EB'}
                      viewBox="0 0 20 20"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <span className="text-sm text-gray-500">
                  {formatDate(review.date_creation)}
                </span>
              </div>
            </div>
          </div>
          <p className="text-gray-700">{review.commentaire}</p>
        </div>
      ))}
    </div>
  );
};

export default ReviewList;