import { useState } from 'react';
import '../../App.css';

function AyahStage() {
  const [count, setCount] = useState(0);

  return (
    <div className="app-container">
      <h1>Ayah Stage</h1>
      <button onClick={() => setCount((prev) => prev + 1)}>
        Count is: {count}
      </button>
    </div>
  );
}

export default AyahStage;
