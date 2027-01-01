import { useState } from 'react';
import '../index.css';
import NavBar from '../components/layout/NavBar.jsx';
import SearchModel from '../components/search/SearchModel.jsx';
import TodaysAyah from '../components/home/TodaysAyah.jsx';
function HomePage() {
  return (
    <>
      <NavBar/>
      <SearchModel/>
      <div className=" todays-ayah">
        <div className="title"></div>
        <TodaysAyah/>
      </div>

    </>
  );
}

export default HomePage;
