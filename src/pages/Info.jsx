import React from 'react';
import { useParams } from 'react-router-dom';
import countries from '../data/countries';

const Info = () => {
  const { id } = useParams();
  const country = countries.find((c) => c.id === id);

  if (!country) return <p>Країну не знайдено.</p>;

  return (
    <div>
      <h3>Цікаві факти про: {country.name}</h3>
      <ul>
        {country.info.map((fact, idx) => (
          <li key={idx}>{fact}</li>
        ))}
      </ul>
    </div>
  );
};

export default Info;
