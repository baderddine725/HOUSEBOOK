import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { formatPrice, calculateTotalPrice } from '../../utils/helpers';

const BookingForm = ({ listingId, pricePerNight, onSubmit, onCancel }) => {
  const { register, handleSubmit, watch, formState: { errors } } = useForm();
  const [totalPrice, setTotalPrice] = useState(0);
  
  const checkIn = watch('date_debut');
  const checkOut = watch('date_fin');
  
  React.useEffect(() => {
    if (checkIn && checkOut) {
      const price = calculateTotalPrice(pricePerNight, checkIn, checkOut);
      setTotalPrice(price);
    }
  }, [checkIn, checkOut, pricePerNight]);
  
  const today = new Date().toISOString().split('T')[0];
  
  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h3 className="text-xl font-semibold text-gray-800 mb-4">Réserver cette propriété</h3>
      
      <form onSubmit={handleSubmit(onSubmit)}>
        <input type="hidden" {...register('listing_id')} value={listingId} />
        
        <div className="mb-4">
          <label htmlFor="date_debut" className="block text-sm font-medium text-gray-700 mb-1">
            Date d'arrivée
          </label>
          <input
            {...register('date_debut', { required: 'La date d\'arrivée est requise' })}
            type="date"
            min={today}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-primary-500 focus:border-primary-500"
          />
          {errors.date_debut && (
            <p className="text-red-500 text-xs mt-1">{errors.date_debut.message}</p>
          )}
        </div>
        
        <div className="mb-4">
          <label htmlFor="date_fin" className="block text-sm font-medium text-gray-700 mb-1">
            Date de départ
          </label>
          <input
            {...register('date_fin', { required: 'La date de départ est requise' })}
            type="date"
            min={checkIn || today}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-primary-500 focus:border-primary-500"
          />
          {errors.date_fin && (
            <p className="text-red-500 text-xs mt-1">{errors.date_fin.message}</p>
          )}
        </div>
        
        <div className="mb-4">
          <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">
            Message pour le propriétaire (optionnel)
          </label>
          <textarea
            {...register('message')}
            rows="4"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-primary-500 focus:border-primary-500"
            placeholder="Informez le propriétaire du motif de votre séjour..."
          ></textarea>
        </div>
        
        {totalPrice > 0 && (
          <div className="mb-4 p-3 bg-gray-100 rounded-md">
            <div className="flex justify-between">
              <span className="text-gray-700">Prix par nuit:</span>
              <span className="font-medium">{formatPrice(pricePerNight)}</span>
            </div>
            <div className="flex justify-between mt-1">
              <span className="text-gray-700">Total:</span>
              <span className="font-bold text-lg">{formatPrice(totalPrice)}</span>
            </div>
          </div>
        )}
        
        <div className="flex space-x-3">
          <button
            type="submit"
            className="flex-1 bg-primary-600 text-white py-2 px-4 rounded-md hover:bg-primary-700 transition"
          >
            Envoyer la demande de réservation
          </button>
          <button
            type="button"
            onClick={onCancel}
            className="flex-1 bg-gray-200 text-gray-800 py-2 px-4 rounded-md hover:bg-gray-300 transition"
          >
            Annuler
          </button>
        </div>
      </form>
    </div>
  );
};

export default BookingForm;