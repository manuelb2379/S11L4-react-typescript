import { Alert, Button, Spinner } from 'react-bootstrap';
import { useParams } from 'react-router';
import { useFetch } from '../redux/useFetch';
import { useAppSelector } from '../redux/hooks';
import type { Article } from '../type/Article';
import { API_URL } from '../api';
import SaveButton from './SaveButton';

const ArticleDetails = () => {
	const { articleId } = useParams<{ articleId: string }>();
	const { data: article, isLoading, fetchError } = useFetch<Article>(`${API_URL}${articleId}/`);
	const isSaved = useAppSelector((state) =>
		state.saved.content.some((a) => a.id === Number(articleId)),
	); // l'id nell'url è una stringa, negli articoli è un numero

	if (isLoading)
		return (
			<div className="text-center my-4">
				<Spinner animation="border" role="status" variant="primary" />
			</div>
		);
	if (fetchError) return <Alert variant="danger" className="my-4">{fetchError}</Alert>;
	if (!article) return <Alert variant="danger" className="my-4">Articolo non trovato</Alert>;

	const date = new Date(article.published_at).toLocaleString('it-IT', {
		dateStyle: 'medium',
		timeStyle: 'short',
	}); // es. 17 dic 2026, 06:50

	return (
		<article className="my-4">
			{/* card allargata */}
			<img
				src={article.image_url}
				alt={article.title}
				className="img-fluid w-100 rounded object-fit-cover mb-3"
				style={{ height: 430 }}
			/>
			<h2 className="fw-semibold">{article.title}</h2>
			<p className="text-body-secondary">
				{article.news_site} · {date}
			</p>
			<p>{article.summary}</p>

			{/* bottoni */}
			<div className="d-flex gap-2">
				<Button variant="success" href={article.url}>
					Leggi l'articolo completo
				</Button>
				<SaveButton article={article} isSaved={isSaved} />
			</div>
		</article>
	);
};

export default ArticleDetails;