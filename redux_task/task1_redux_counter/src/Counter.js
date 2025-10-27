import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { increment, decrement } from './actions';

function Counter() {
  const count = useSelector(state => state.count);
  const dispatch = useDispatch();

  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <h1>Redux Counter</h1>
      <h2>{count}</h2>
      <button onClick={() => dispatch(increment())} style={{ margin: '10px', padding: '10px 20px' }}>
        Increment
      </button>
      <button onClick={() => dispatch(decrement())} style={{ margin: '10px', padding: '10px 20px' }}>
        Decrement
      </button>
    </div>
  );
}

export default Counter;
