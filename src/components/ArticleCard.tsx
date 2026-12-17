import { Card } from 'react-bootstrap';
import { Link } from 'react-router';
import { useAppSelector } from '../redux/hooks';
import type { Article } from '../type/Article';
import SaveButton from './SaveButton';

interface ArticleCardProps {
	article: Article;
}

const ArticleCard = ({ article }: ArticleCardProps) => {
	const isSaved = useAppSelector((state) =>
		state.saved.content.some((a) => a.id === article.id),
	); // true se l'articolo è già tra i salvati

	const date = new Date(article.published_at).toLocaleString('it-IT', {
		dateStyle: 'medium',
		timeStyle: 'short',
	}); // es. 17 dic 2026, 06:50

	return (
		<Card className="h-100">
			<Card.Img
				variant="top"
				src={article.image_url}
				alt={article.title}
				className="object-fit-cover"
				style={{ height: 250 }}
			/>
			<Card.Body className="d-flex flex-column">
				<Card.Title>{article.title}</Card.Title>
				<Card.Subtitle className="mb-2 small text-body-secondary">
					{article.news_site} · {date}
				</Card.Subtitle>
				<Card.Text>{article.summary}</Card.Text>

				{/* bottoni sempre in fondo alla card */}
				<div className="mt-auto d-flex gap-2">
					<Link to={`/articolo/${article.id}`} className="btn btn-primary">
						Leggi
					</Link>
					<SaveButton article={article} isSaved={isSaved} />
				</div>
			</Card.Body>
		</Card>
	);
};

export default ArticleCard;