import { Button } from 'react-bootstrap';
import { useAppDispatch } from '../redux/hooks';
import { toggleSaved } from '../redux/savedSlice';
import type { Article } from '../type/Article';

interface SaveButtonProps {
	article: Article;
	isSaved: boolean;
}

/* bottone salva, se l'articolo è già salvato diventa giallo pieno */
const SaveButton = ({ article, isSaved }: SaveButtonProps) => {
	const dispatch = useAppDispatch();

	return (
		<Button
			variant={isSaved ? 'warning' : 'outline-warning'}
			onClick={() => dispatch(toggleSaved(article))}
		>
			{isSaved ? 'Salvato' : 'Salva'}
		</Button>
	);
};

export default SaveButton;