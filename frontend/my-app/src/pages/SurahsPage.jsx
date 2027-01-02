import { useEffect, useState } from "react";
import SurahList from "../components/surah/SurahList";

function SurahsPage(){
    return(
        <div className=" p-10 flex-col items-center justify-center h-screen w-full">
            <SurahList />
        </div>
    )
}

export default SurahsPage;