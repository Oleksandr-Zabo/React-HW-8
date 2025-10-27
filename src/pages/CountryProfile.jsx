import React from 'react';
import { useParams, Link, Outlet, useNavigate, useLocation } from 'react-router-dom';
import countries from '../data/countries';

const CountryProfile = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const country = countries.find((c) => c.id === id);

  const location = useLocation();
  const isNested =
    (id && location.pathname.includes(`/${id}/info`)) ||
    (id && location.pathname.includes(`/${id}/food`));

  if (!country) {
    return (
      <div>
        <h2>Країну не знайдено</h2>
        <p>
          Поверніться до <Link to="/countries">списку країн</Link>.
        </p>
      </div>
    );
  }

  return (
    <div>
      <h2>{country.name}</h2>
      <p>{country.description}</p>

      <div style={{ marginTop: 8, marginBottom: 8 }}>
        <button onClick={() => navigate(-1)} style={{ marginRight: 8 }}>
          Назад
        </button>
        {<Link to="/countries">До списку</Link>}
      </div>

      {!isNested && (
        <nav style={{ marginBottom: 12 }}>
          <Link to={`info`} style={{ marginRight: 8 }}>
            Цікаві факти
          </Link>
          <Link to={`food`}>Популярні страви</Link>
        </nav>
      )}

      <section>
        <Outlet />
      </section>
    </div>
  );
};

export default CountryProfile;
