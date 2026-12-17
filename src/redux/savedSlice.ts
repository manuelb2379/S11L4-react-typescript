import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { Article } from '../type/Article';

interface SavedState {
	content: Article[];
}

/* all'avvio legge i salvati dal localStorage, se non c'è niente parte vuoto */
const initialState: SavedState = {
	content: JSON.parse(localStorage.getItem('salvati') ?? '[]'),
};

const savedSlice = createSlice({
	name: 'saved',
	initialState,
	reducers: {
		/* se l'articolo c'è già lo toglie, altrimenti lo aggiunge */
		toggleSaved: (state, action: PayloadAction<Article>) => {
			if (state.content.some((a) => a.id === action.payload.id)) {
				state.content = state.content.filter((a) => a.id !== action.payload.id);
			} else {
				state.content.push(action.payload);
			}
		},
		/* toglie un solo articolo, arriva solo l'id */
		removeSaved: (state, action: PayloadAction<number>) => {
			state.content = state.content.filter((a) => a.id !== action.payload);
		},
		/* svuota tutta la lista */
		clearSaved: (state) => {
			state.content = [];
		},
	},
});

export const { toggleSaved, removeSaved, clearSaved } = savedSlice.actions;
export default savedSlice.reducer;