import { useState ,useContext } from "react";
import { DataContext } from "./DataContext";

function Popu() {
 const receivedData = useContext(DataContext);
    const [popup, setPopup]=useState(false)



    const openwindow =()=>{
            setPopup (true)     
    }

     const closewindow =()=>{
            setPopup (false)   
    }
    

   



return(

    <>
    
    <h3>Popup window</h3>

    <button onClick={openwindow}>Open</button>

    {popup &&(
        <div style={{ border: "1px solid black", padding: "15px", marginTop: "10px" }}>
          <p>இது உங்கள் Popup மெசேஜ்!</p>
          <button onClick={closewindow}>Close</button>
        </div>
    )}


<h3>{receivedData}</h3>



    </>
)    

}

export default Popu;