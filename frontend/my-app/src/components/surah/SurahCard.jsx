function SurahCard(props) {
    return(
        <div className="flex flex-row justify-between p-7 bg-surface m-2 width-full">
            <div className="right flex gap-3 flex-row ">
                <div className="number flex items-center w-7 h-7 justify-center bg-accent"> {props.surah.number} </div>
                <div className="data flex flex-col gap-2">
                    <div className="name"> {props.surah.nameAr} </div>
                    <div className="flex items-center gap-3">
                        <div className="rev">{props.surah.revelationType==="Meccan"? "مكية": "مدنية"}</div>
                        <div className="w-1 h-1 bg-accent rounded-full"></div>
                        <div className="ayas">{props.surah.ayahCount} ايات</div>
                    </div>
                </div>
            </div>
            <div className="left flex flex-col">
                <div className="data">
                        <div className="name"> {props.surah.nameEn} </div>
                        <div dir="ltr" className="flex items-center gap-3">
                        <div className="rev">{props.surah.revelationType}</div>
                        <div className="w-1 h-1 bg-accent rounded-full"></div>
                            <div className="ayas">{props.surah.ayahCount} verses </div>
                        </div>
                    </div>
                </div>
        </div>
    )
}
export default SurahCard;