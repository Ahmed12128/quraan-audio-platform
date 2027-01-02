import { useEffect, useState } from "react";
import SurahCard from "./SurahCard";
import getSurahs from "../../api/quranApi";

function SurahList(){

    const [surahs, setSurahs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(()=>{
        setLoading(true);
        setError(null);
        const controller = new AbortController();
        async function getAllSurahs(){
            try{
                const data = await getSurahs("",controller.signal);
                if(!controller.signal.aborted){
                    setSurahs(data);
                }

            }catch(err){
                if(err.name !=="AbortError" && !controller.signal.aborted){
                    setError(err.message);
                }
            }finally{
                if(!controller.signal.aborted){
                    setLoading(false);
                }
            }
        }
        getAllSurahs(); 
        return ()=>{
            controller.abort();
        }
    }, [])
    if(loading)return <p>loading...</p>
    if(error) return <h1>Error: {error}</h1>
    return(
        <div className="flex  flex-col gap-5">
            {surahs.map((surah)=>(
                <SurahCard key={surah.id} surah= {surah}/>
            ))}
        </div>
    )
}

export default SurahList;