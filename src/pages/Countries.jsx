import React from 'react';
import { Link } from 'react-router-dom';
import countries from '../data/countries';

const Countries = () => {
	return (
		<div>
			<h2>Список країн</h2>
			<ul>
				{countries.map((c) => (
					<li key={c.id} style={{ marginBottom: 8 }}>
						<strong>{c.name}</strong>
						<div style={{ marginTop: 4 }}>
							<Link to={`/countries/${c.id}`} style={{ marginRight: 8 }}>
								Профіль
							</Link>
							<Link to={`/countries/${c.id}/info`} style={{ marginRight: 8 }}>
								Факти
							</Link>
							<Link to={`/countries/${c.id}/food`}>Страви</Link>
						</div>
					</li>
				))}
			</ul>
		</div>
	);
};

export default Countries;
