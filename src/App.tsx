import { useEffect } from 'react';
import { Routes, Route } from 'react-router';
import { Container, Alert } from 'react-bootstrap';
import { useAppSelector } from './redux/hooks';
import MyNavbar from './components/MyNavbar';
import ArticleList from './components/ArticleList';
import ArticleDetails from './components/ArticleDetails';
import SavedArticles from './components/SavedArticles';

const App = () => {
	const saved = useAppSelector((state) => state.saved.content);

	/* a ogni cambiamento dei salvati li riscrive nel localStorage */
	useEffect(() => {
		localStorage.setItem('salvati', JSON.stringify(saved));
	}, [saved]);

	return (
		<>
			<MyNavbar />
			<Container>
				{/* pagine dell'app */}
				<Routes>
					<Route path="/" element={<ArticleList />} />
					<Route path="/articolo/:articleId" element={<ArticleDetails />} />
					<Route path="/salvati" element={<SavedArticles />} />
					<Route path="*" element={<Alert variant="warning" className="my-4">Pagina non trovata</Alert>} />
				</Routes>
			</Container>
		</>
	);
};

export default App;