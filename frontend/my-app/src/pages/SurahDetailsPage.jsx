import { useEffect, useState } from "react";
import { useParams } from "react-router";
import SurahCard from "../components/surah/SurahCard";
function SurahDetailsPage(){
    const {surahNumber} = useParams();
    const surahInt = Number(surahNumber)
    if(!Number.isInteger(surahInt) || surahInt<1 || surahInt >114)return <h1>Surah not found</h1>
    return(
        <div className=" p-10 flex-col items-center justify-center h-screen w-full">
            hello from details surah page {surahNumber}
        </div>
    )
}

export default SurahDetailsPage;