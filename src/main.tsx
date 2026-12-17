import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router';
import { Provider } from 'react-redux';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import App from './App.tsx';
import { store } from './redux/store.ts';

createRoot(document.getElementById('root')!).render(
	<StrictMode>
		{/* lo store di redux arriva a tutti i componenti */}
		<Provider store={store}>
			{/* il router gestisce le pagine */}
			<BrowserRouter>
				<App />
			</BrowserRouter>
		</Provider>
	</StrictMode>,
);