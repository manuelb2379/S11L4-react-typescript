import { useEffect, useState } from 'react';
import type { ChangeEvent, SubmitEvent } from 'react';
import { Row, Col, Form, Spinner, Alert } from 'react-bootstrap';
import { useSearchParams } from 'react-router';
import { useFetch } from '../redux/useFetch';
import type { ArticlesResponse } from '../type/Article';
import { API_URL } from '../api';
import ArticleCard from './ArticleCard';

const ArticleList = () => {
	const [searchParams, setSearchParams] = useSearchParams();
	const search = searchParams.get('search') ?? ''; // ricerca attuale presa dall'url
	const [query, setQuery] = useState(search); // testo scritto nell'input

	/* se l'url cambia, per esempio con il click su "Notizie", l'input si riallinea */
	useEffect(() => {
		setQuery(search);
	}, [search]);

	/* massimo 15 articoli, con la ricerca solo se c'è */
	const url = search
		? `${API_URL}?limit=15&search=${encodeURIComponent(search)}`
		: `${API_URL}?limit=15`;

	const { data, isLoading, fetchError } = useFetch<ArticlesResponse>(url);

	const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
		setQuery(e.target.value);
	};

	/* con invio la ricerca finisce nell'url, input vuoto torna alla home */
	const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
		e.preventDefault();
		const text = query.trim();
		setSearchParams(text ? { search: text } : {});
	};

	return (
		<>
			{/* intestazione con il conteggio */}
			<div className="text-center my-4">
				<h1 className="fw-bold">Benvenuti su Spaceflight News</h1>
				<p className="text-body-secondary mb-1">Le ultime notizie sui voli spaziali</p>
				{data && !isLoading && (
					<p className="text-body-secondary small">
						{data.count} articoli {search ? `trovati per "${search}"` : 'disponibili'}
					</p>
				)}
			</div>

			{/* ricerca */}
			<Form onSubmit={handleSubmit} className="mb-4">
				<Form.Control
					type="text"
					placeholder="Cerca (es. Artemis) e premi Invio"
					value={query}
					onChange={handleChange}
				/>
			</Form>

			{isLoading && (
				<div className="text-center">
					<Spinner animation="border" role="status" variant="primary" />
				</div>
			)}
			{fetchError && <Alert variant="danger">{fetchError}</Alert>}
			{data && !isLoading && data.results.length === 0 && (
				<Alert variant="info">Nessun articolo trovato per "{search}"</Alert>
			)}

			{/* griglia delle card */}
			{!isLoading && (
				<Row className="g-4 mb-4">
					{data?.results.map((article) => (
						<Col xs={12} md={6} lg={4} key={article.id}>
							<ArticleCard article={article} />
						</Col>
					))}
				</Row>
			)}
		</>
	);
};

export default ArticleList;