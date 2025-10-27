import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { addItem, removeItem, toggleComplete, startEdit, updateItem, cancelEdit } from './itemsSlice';

function ItemsList() {
  const items = useSelector(state => state.items.items);
  const editingItem = useSelector(state => state.items.editingItem);
  const dispatch = useDispatch();
  const [inputValue, setInputValue] = useState('');
  const [editValue, setEditValue] = useState('');

  const handleAdd = () => {
    if (inputValue.trim()) {
      dispatch(addItem(inputValue));
      setInputValue('');
    }
  };

  const handleEdit = (item) => {
    dispatch(startEdit(item.id));
    setEditValue(item.name);
  };

  const handleUpdate = () => {
    if (editValue.trim()) {
      dispatch(updateItem({ id: editingItem, name: editValue }));
      setEditValue('');
    }
  };

  const handleCancelEdit = () => {
    dispatch(cancelEdit());
    setEditValue('');
  };

  return (
    <div style={{ maxWidth: '600px', margin: '0 auto', padding: '20px' }}>
      <h1>Redux Toolkit CRUD</h1>
      
      <div style={{ marginBottom: '20px' }}>
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Enter item name..."
          style={{ padding: '10px', marginRight: '10px', width: '300px' }}
        />
        <button onClick={handleAdd} style={{ padding: '10px 20px' }}>
          Add Item
        </button>
      </div>

      <div>
        <h2>Items List</h2>
        {items.length === 0 ? (
          <p>No items yet. Add one above!</p>
        ) : (
          items.map(item => (
            <div key={item.id} style={{
              display: 'flex',
              alignItems: 'center',
              marginBottom: '10px',
              padding: '10px',
              border: '1px solid #ccc',
              borderRadius: '5px',
              backgroundColor: item.completed ? '#f0f0f0' : '#fff'
            }}>
              <input
                type="checkbox"
                checked={item.completed}
                onChange={() => dispatch(toggleComplete(item.id))}
                style={{ marginRight: '10px' }}
              />
              
              {editingItem === item.id ? (
                <div style={{ display: 'flex', flex: 1, alignItems: 'center' }}>
                  <input
                    type="text"
                    value={editValue}
                    onChange={(e) => setEditValue(e.target.value)}
                    style={{ padding: '5px', marginRight: '10px', flex: 1 }}
                  />
                  <button onClick={handleUpdate} style={{ padding: '5px 10px', marginRight: '5px' }}>
                    Save
                  </button>
                  <button onClick={handleCancelEdit} style={{ padding: '5px 10px' }}>
                    Cancel
                  </button>
                </div>
              ) : (
                <>
                  <span style={{
                    flex: 1,
                    textDecoration: item.completed ? 'line-through' : 'none',
                    color: item.completed ? '#999' : '#000'
                  }}>
                    {item.name}
                  </span>
                  <button
                    onClick={() => handleEdit(item)}
                    style={{ padding: '5px 10px', marginRight: '5px', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '3px' }}
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => dispatch(removeItem(item.id))}
                    style={{ padding: '5px 10px', backgroundColor: '#dc3545', color: 'white', border: 'none', borderRadius: '3px' }}
                  >
                    Delete
                  </button>
                </>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default ItemsList;
