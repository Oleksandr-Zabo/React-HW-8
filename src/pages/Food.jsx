import React from 'react';
import { useParams } from 'react-router-dom';
import countries from '../data/countries';

const Food = () => {
  const { id } = useParams();
  const country = countries.find((c) => c.id === id);

  if (!country) return <p>Країну не знайдено.</p>;

  return (
    <div>
      <h3>Популярні страви в: {country.name}</h3>
      <ul>
        {country.food.map((dish, idx) => (
          <li key={idx}>{dish}</li>
        ))}
      </ul>
    </div>
  );
};

export default Food;
