import { useState } from 'react';
import './index.css';
import HomePage from './pages/HomePage.jsx'
import { Route, Routes } from 'react-router';
import SurahsPage from './pages/SurahsPage.jsx';

function App() {
  const [count, setCount] = useState(0);

  return (
    <Routes>
      <Route path='/' element={<HomePage/>}/>
      <Route path='/surahs' element={<SurahsPage/>}/>
    </Routes>
  );
}

export default App;
