import { useState } from 'react';
import '../../App.css';

function NavBar() {
  const [count, setCount] = useState(0);

  return (
    <div className="app-container">
      <h1>Nav Bar</h1>
      <button onClick={() => setCount((prev) => prev + 1)}>
        Count is: {count}
      </button>
    </div>
  );
}

export default NavBar;
