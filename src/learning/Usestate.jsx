import {useState} from 'react'

export const Usestate = () => {

    const [Language, setLanguage] = useState("React"); 
    
    // const Onchange = () => {
        
    //     setLanguage("React3")
    // }



  return (
   <div>
        <button onClick={()=> setLanguage("React2")}>click change</button>
        <h1>Selected Language: {Language}</h1>
    </div>
  )
}
