import { useEffect, useState, useLayoutEffect } from "react"


function Localstorage(){


const [lname,setLname]=useState(()=>{
  return  localStorage.getItem('userName') || ""; 
})


const [sname, setSname] = useState(() => {
  return sessionStorage.getItem('sessionUser') || ""; 
});





 


useEffect(() => {
    localStorage.setItem('userName', lname);
    sessionStorage.setItem('sessionUser', sname);
  }, [lname]);










return(

    <>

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
   
    </>
);




}







export default Localstorage;