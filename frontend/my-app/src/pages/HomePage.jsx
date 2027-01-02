import { useState } from 'react';
import '../index.css';
import NavBar from '../components/layout/NavBar.jsx';
import SearchModel from '../components/search/SearchModel.jsx';
import TodaysAyah from '../components/home/TodaysAyah.jsx';
function HomePage() {
  return (
    <div className='home-page w-full h-full flex flex-col gap-5 items-center justify-center bg-surface'>
      <div className='flex flex-col gap-5 items-center w-full justify-center bg-background'>
      <NavBar/>
      <SearchModel/>
      </div>
      <div className=" todays-ayah ">
        <div className="title"></div>
        <TodaysAyah/>
      </div>

    </div>
  );
}

export default HomePage;
