import React from 'react';
import { useForm } from 'react-hook-form';
import { TUNISIAN_CITIES, PROPERTY_TYPES } from '../../utils/constants';

const PropertyFilter = ({ filters, onFilterChange }) => {
  const { register, handleSubmit, reset } = useForm({
    defaultValues: filters,
  });

  const onSubmit = (data) => {
    onFilterChange(data);
  };

  const handleReset = () => {
    reset({
      ville: '',
      minPrice: '',
      maxPrice: '',
      type: '',
      chambres: '',
      sortBy: '',
    });
    onFilterChange({
      ville: '',
      minPrice: '',
      maxPrice: '',
      type: '',
      chambres: '',
      sortBy: '',
    });
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-xl font-semibold text-gray-800 mb-4">Filtrer les propriétés</h2>
      
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div>
          <label htmlFor="ville" className="block text-sm font-medium text-gray-700 mb-1">
            Ville
          </label>
          <select
            {...register('ville')}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-primary-500 focus:border-primary-500"
          >
            <option value="">Toutes les villes</option>
            {TUNISIAN_CITIES.map((city) => (
              <option key={city} value={city}>
                {city}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="type" className="block text-sm font-medium text-gray-700 mb-1">
            Type de propriété
          </label>
          <select
            {...register('type')}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-primary-500 focus:border-primary-500"
          >
            <option value="">Tous les types</option>
            {PROPERTY_TYPES.map((type) => (
              <option key={type.value} value={type.value}>
                {type.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="chambres" className="block text-sm font-medium text-gray-700 mb-1">
            Chambres
          </label>
          <select
            {...register('chambres')}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-primary-500 focus:border-primary-500"
          >
            <option value="">Peu importe</option>
            <option value="1">1</option>
            <option value="2">2</option>
            <option value="3">3</option>
            <option value="4">4</option>
            <option value="5">5+</option>
          </select>
        </div>

        <div>
          <label htmlFor="minPrice" className="block text-sm font-medium text-gray-700 mb-1">
            Prix min (TND/nuit)
          </label>
          <input
            {...register('minPrice')}
            type="number"
            min="0"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-primary-500 focus:border-primary-500"
          />
        </div>

        <div>
          <label htmlFor="maxPrice" className="block text-sm font-medium text-gray-700 mb-1">
            Prix max (TND/nuit)
          </label>
          <input
            {...register('maxPrice')}
            type="number"
            min="0"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-primary-500 focus:border-primary-500"
          />
        </div>

        <div>
          <label htmlFor="sortBy" className="block text-sm font-medium text-gray-700 mb-1">
            Trier par
          </label>
          <select
            {...register('sortBy')}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-primary-500 focus:border-primary-500"
          >
            <option value="">Par défaut</option>
            <option value="price_asc">Prix: Croissant</option>
            <option value="price_desc">Prix: Décroissant</option>
            <option value="date">Plus récent</option>
          </select>
        </div>

        <div className="flex space-x-2">
          <button
            type="submit"
            className="flex-1 bg-primary-600 text-white py-2 px-4 rounded-md hover:bg-primary-700 transition"
          >
            Appliquer
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="flex-1 bg-gray-200 text-gray-800 py-2 px-4 rounded-md hover:bg-gray-300 transition"
          >
            Réinitialiser
          </button>
        </div>
      </form>
    </div>
  );
};

export default PropertyFilter;