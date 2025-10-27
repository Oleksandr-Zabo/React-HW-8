import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
	return (
		<div>
			<h1>Вітаю!</h1>
			<p>Ласкаво просимо — оберіть одну з доступних сторінок:</p>
			<ul>
				<li>
					<Link to="/countries">Список країн</Link>
				</li>
			</ul>
		</div>
	);
};

export default Home;
