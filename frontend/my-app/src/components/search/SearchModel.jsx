import { useState } from 'react';
import '../../App.css';

function SearchModel() {
  const [count, setCount] = useState(0);

  return (
    <div className="app-container">
      <h1>Search Model</h1>
      <button onClick={() => setCount((prev) => prev + 1)}>
        Count is: {count}
      </button>
    </div>
  );
}

export default SearchModel;
