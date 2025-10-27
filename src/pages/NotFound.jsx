import React from 'react';
import { Link } from 'react-router-dom';

const NotFound = () => {
	return (
		<div>
			<h2>404 — Сторінку не знайдено</h2>
			<p>Сторінка, яку ви шукаєте, не існує.</p>
			<p>
				Повернутись на <Link to="/">Головну</Link>
			</p>
		</div>
	);
};

export default NotFound;
