export default function Button(prop){
    return(
        <>
            <button className="bg-accent rounded-md p-3 text-background"> {prop.value}</button>
            
        </>
    )
}