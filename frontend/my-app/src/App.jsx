import { useState } from 'react';
import './App.css';
import AyahStage from './components/stage/AyahStage';
import NavBar from './components/layout/NavBar';
import AudioPlayerBar from './components/player/AudioPlayerBar';
import SearchModel from './components/search/SearchModel';

function App() {
  const [count, setCount] = useState(0);

  return (
    <div className="app-container">
      <h1>React JSX Starter</h1>
      <NavBar/>
      <SearchModel/>
      <AyahStage/>
      <AudioPlayerBar/>
    </div>
  );
}

export default App;
