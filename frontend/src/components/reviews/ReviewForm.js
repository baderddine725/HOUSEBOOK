import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';

const schema = yup.object().shape({
  note: yup.number().required('La note est requise').min(1, 'La note doit être d\'au moins 1').max(5, 'La note ne peut pas dépasser 5'),
  commentaire: yup.string().required('Le commentaire est requis'),
});

const ReviewForm = ({ listingId, onSubmit }) => {
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const { register, handleSubmit, setValue, formState: { errors } } = useForm({
    resolver: yupResolver(schema),
  });

  const handleRatingClick = (value) => {
    setRating(value);
    setValue('note', value);
  };

  const onFormSubmit = (data) => {
    onSubmit({
      ...data,
      listing_id: listingId,
    });
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h3 className="text-lg font-medium text-gray-800 mb-4">Laisser un avis</h3>
      
      <form onSubmit={handleSubmit(onFormSubmit)}>
        <input type="hidden" {...register('note')} value={rating} />
        
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Note
          </label>
          <div className="flex space-x-1">
            {[1, 2, 3, 4, 5].map((value) => (
              <button
                key={value}
                type="button"
                onClick={() => handleRatingClick(value)}
                onMouseEnter={() => setHoverRating(value)}
                onMouseLeave={() => setHoverRating(0)}
                className="focus:outline-none"
              >
                <svg
                  className="w-8 h-8"
                  fill={(hoverRating >= value || rating >= value) ? '#FCD34D' : '#E5E7EB'}
                  viewBox="0 0 20 20"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              </button>
            ))}
          </div>
          {errors.note && (
            <p className="text-red-500 text-xs mt-1">{errors.note.message}</p>
          )}
        </div>
        
        <div className="mb-4">
          <label htmlFor="commentaire" className="block text-sm font-medium text-gray-700 mb-1">
            Commentaire
          </label>
          <textarea
            {...register('commentaire')}
            rows="4"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-primary-500 focus:border-primary-500"
            placeholder="Partagez votre expérience..."
          ></textarea>
          {errors.commentaire && (
            <p className="text-red-500 text-xs mt-1">{errors.commentaire.message}</p>
          )}
        </div>
        
        <button
          type="submit"
          className="bg-primary-600 text-white py-2 px-4 rounded-md hover:bg-primary-700 transition"
        >
          Soumettre l'avis
        </button>
      </form>
    </div>
  );
};

export default ReviewForm;