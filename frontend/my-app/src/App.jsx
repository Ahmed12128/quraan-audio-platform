import { useState } from 'react';
import './index.css';
import HomePage from './pages/HomePage.jsx'
import { Route, Routes } from 'react-router';
import SurahsPage from './pages/SurahsPage.jsx';
import SurahDetailsPage from './pages/SurahDetailsPage.jsx';

function App() {

  return (
    <Routes>
      <Route path='/' element={<HomePage/>}/>
      <Route path='/surahs' element={<SurahsPage/>}/>
      <Route
        path="/surahs/:surahNumber"
        element={<SurahDetailsPage />}
      />
    </Routes>
  );
}

export default App;
