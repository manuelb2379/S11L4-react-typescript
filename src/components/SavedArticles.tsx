import { Alert, Button, ListGroup } from 'react-bootstrap';
import { Link } from 'react-router';
import { useAppDispatch, useAppSelector } from '../redux/hooks';
import { removeSaved, clearSaved } from '../redux/savedSlice';

const SavedArticles = () => {
	const saved = useAppSelector((state) => state.saved.content);
	const dispatch = useAppDispatch();

	/* svuota la lista solo dopo la conferma */
	const handleClearAll = () => {
		if (window.confirm('Vuoi eliminare tutte le notizie salvate?')) dispatch(clearSaved());
	};

	return (
		<section className="my-4">
			{/* intestazione con il conteggio */}
			<div className="text-center mb-4">
				<h1 className="fw-bold">Notizie salvate</h1>
				<p className="text-body-secondary">
					{saved.length} {saved.length === 1 ? 'notizia' : 'notizie'}
				</p>
			</div>

			{saved.length === 0 ? (
				<Alert variant="info">Non hai ancora salvato nessuna notizia</Alert>
			) : (
				<>
					{/* svuota tutta la lista */}
					<div className="d-flex justify-content-end mb-2">
						<Button variant="danger" onClick={handleClearAll}>
							Elimina tutto
						</Button>
					</div>

					{/* elenco dei salvati */}
					<ListGroup>
						{saved.map((article) => (
							<ListGroup.Item
								key={article.id}
								className="d-flex justify-content-between align-items-center gap-3"
							>
								<div>
									<Link to={`/articolo/${article.id}`}>{article.title}</Link>{' '}
									<span className="text-body-secondary">({article.news_site})</span>
									<div className="small text-body-secondary">
										{new Date(article.published_at).toLocaleString('it-IT', {
											dateStyle: 'medium',
											timeStyle: 'short',
										})}
									</div>
								</div>
								<Button
									variant="outline-danger"
									size="sm"
									aria-label="Elimina dai salvati"
									onClick={() => dispatch(removeSaved(article.id))}
								>
									<i className="bi bi-trash"></i>
								</Button>
							</ListGroup.Item>
						))}
					</ListGroup>
				</>
			)}
		</section>
	);
};

export default SavedArticles;