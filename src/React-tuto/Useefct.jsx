import { useEffect, useState } from "react"


function Useeft(){
const [name, setName]= useState("tamil")
const [count , setCount]=useState(0)
const [search, setSearch]=useState("")



const [load , setLoad] = useState("Page loading....")



const handlclick=(()=> setName("Diya"))
const handlclickCount=(()=> setCount (count + 1))
const handleSearch=((e) =>  setSearch (e.target.value))













useEffect(() => {
  const timer = setTimeout(() => {
    setLoad("page loaded...");
  }, 2000);

  return () => clearTimeout(timer); // Component close aana timer-a stop pannidum
}, []);






return(

    <>
    <h1>{name}, {count}, {search}</h1>

    <button onClick={handlclick}>Change name</button> {" "}
    <button onClick={handlclickCount}>+</button> {" "}
    <input onChange={handleSearch} type="text"/> {" "}
    
    <p>{load}</p>

   

    </>
);




}







export default Useeft;