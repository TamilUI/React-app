import { useState } from "react"


function Showhide() {


    const [ison , setIson] =useState(false)
    
    const [isopen, setIsopen]=useState(false)
    const [header, setHeader] =useState("Header")







    
    const accorden = () => {

        if (isopen) {

            setIsopen(false)
        }

        else {
            setIsopen(true)
        }
    }


    let textContent;

    if (isopen) {
        textContent = "This is My text"
    }



const onclcikswitch =()=>{
    if(ison){
        setIson(false)
    }
    else {
        setIson(true)
    }
}


let textInput;

if(ison){

    textInput="Light ON 💡 ";
}

else{
    textInput="Light OFF 🌑";
}






return(

    <>
    <button onClick={onclcikswitch}> {textInput}</button> {" "}<br></br><br></br>

    <button style={{padding:"10px"}} onClick={accorden}> {header} {setIsopen }, {isopen ? "-" : "+"}   </button> {" "}
    <h2>{textContent}</h2>
    </>
)

}


export default Showhide;