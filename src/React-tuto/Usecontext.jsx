import { useContext, createContext, useState } from "react";

const Namecontext = createContext();


function Usecontect() {



const [username, setUsername]=useState("Gust")    
    

return(

    <Namecontext.Provider value ={username}>
    <Parent />
    <button onClick={()=>setUsername("Tamil")}> Change user name : </button>
    </Namecontext.Provider>



)

}

function Parent() {
  return <Child />;
}


function Child() {
  const name = useContext(Namecontext);
  return <h1>வணக்கம், {name}!</h1>;
}

export default Usecontect