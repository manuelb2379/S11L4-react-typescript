/* un articolo come arriva dall'api, solo i campi che usiamo */
export interface Article {
	id: number;
	title: string;
	url: string;
	image_url: string;
	news_site: string;
	summary: string;
	published_at: string;
}

/* risposta della lista, count è il totale degli articoli trovati */
export interface ArticlesResponse {
	count: number;
	next: string | null;
	previous: string | null;
	results: Article[];
}