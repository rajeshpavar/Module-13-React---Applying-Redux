import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  items: [],
  editingItem: null
};

const itemsSlice = createSlice({
  name: 'items',
  initialState,
  reducers: {
    addItem: (state, action) => {
      const newItem = {
        id: Date.now(),
        name: action.payload,
        completed: false
      };
      state.items.push(newItem);
    },
    removeItem: (state, action) => {
      state.items = state.items.filter(item => item.id !== action.payload);
    },
    toggleComplete: (state, action) => {
      const item = state.items.find(item => item.id === action.payload);
      if (item) {
        item.completed = !item.completed;
      }
    },
    startEdit: (state, action) => {
      state.editingItem = action.payload;
    },
    updateItem: (state, action) => {
      const { id, name } = action.payload;
      const item = state.items.find(item => item.id === id);
      if (item) {
        item.name = name;
      }
      state.editingItem = null;
    },
    cancelEdit: (state) => {
      state.editingItem = null;
    }
  }
});

export const { addItem, removeItem, toggleComplete, startEdit, updateItem, cancelEdit } = itemsSlice.actions;
export default itemsSlice.reducer;
