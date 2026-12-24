import { useEffect, useState, useLayoutEffect } from "react"


function Useeft(){
const [name, setName]= useState("tamil")
const [count , setCount]=useState(0)
const [search, setSearch]=useState("")
const [value, setValue] = useState(0);

const [lname,setLname]=useState(()=>{

  return  localStorage.getItem('userName') || ""; 
})


const [sname, setSname] = useState(() => {
  return sessionStorage.getItem('sessionUser') || ""; 
});


const [load , setLoad] = useState("Page loading....")



const handlclick=(()=> setName("Diya"))
const handlclickCount=(()=> setCount (count + 1))
const handleSearch=((e) =>  setSearch (e.target.value))


 useLayoutEffect(() => {
    if (value === 0) {
      setValue(10 + Math.random() * 200);
    }
  }, [value]);



useEffect(() => {
    localStorage.setItem('userName', lname);
    sessionStorage.setItem('sessionUser', sname);
  }, [lname]);



useEffect(() => {
  document.title = `${name}`;
}, [name]);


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

   <input 
        type="text" 
        value={lname} 
        onChange={(e) => setLname(e.target.value)} 
        placeholder="உங்கள் பெயரை டைப் செய்யவும்"
      />
      <p> Local Storage , {lname}!</p>
      <input 
      type="text" 
      value={sname} 
      onChange={(e) => setSname(e.target.value)} 
      placeholder="SessionStorage பெயர்"
    />
    <p>SessionStorage , {sname}!</p>
<div style={{ padding: '20px' }}>
      <h2>மதிப்பு: {value}</h2>
      <button onClick={() => setValue(0)}>
        எண்ணை மாற்று (Click Me)
      </button>
    </div>
    </>
);




}







export default Useeft;