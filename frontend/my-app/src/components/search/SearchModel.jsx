import { useEffect, useState } from 'react';
import '../../App.css';
import getSurahs from '../../api/quranApi';

function SearchModel() {
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState([]);
  const [error, setError] = useState(null);

  useEffect(()=>{
    if (query.trim().length < 2) {
      setResults([]);
      setLoading(false);
      setError(null);
      return;
  }
    const controller = new AbortController();
    setError(null);
    setLoading(true);
    async function searchSurahs(){
      try{
        const data = await getSurahs(query.trim(), controller.signal);
        if (!controller.signal.aborted) {
          setResults(data);
        }
        
        
      }catch(error){
        if (
          error.name !== "AbortError" &&
          !controller.signal.aborted
        ) {
          setError(error.message);
        }
        
      }finally{
        if(!controller.signal.aborted){
          setLoading(false);
        }
      }
    }
    const timer = setTimeout(searchSurahs, 500);
    return ()=> {
        controller.abort();
        clearTimeout(timer);
    }
  }, [query])
  return (
    <div className="app-container">
      <input type="search" name="search-surahs" id="surah-search" value={query} onChange={(e)=>{setQuery(e.target.value)}} />
      <div>
        {loading?<div>loading...</div>:error? <h1>Error happened, {error}</h1>:(query.trim().length>=2 && !results.length)? <h1>No results.</h1>:<div>
          {results.map((surah)=>(
            <span key={surah.id}>{surah.nameAr}</span>
          ))}
          </div>}
      </div>
    </div>
  );
}

export default SearchModel;
