async function getSurahs (search="", signal){
    const res = await fetch(`http://localhost:5001/api/v1/surahs?search=${encodeURIComponent(search)}`,{signal});
    if(!res.ok){
        throw new Error("Failed to fetch surahs");
    }
    const result = await res.json();
    return result.data;
}

export default getSurahs;