import React from 'react'
import { useEffect, useState } from 'react'

export const Ueffect = () => {

    const [a, setA] = useState('');
    const [b, setB] = useState('');
    const [c, setC] = useState('');


    // useEffect(() => {
    //     console.log("useEffect called");
    // })


    //  useEffect(() => {
    //     console.log("useEffect called");
    // },[a, b])


     useEffect(() => {
        console.log("useEffect called");
    },[])




  return (

<div>


   {a}
   <button onClick={()=> setA(10)}>Change A</button>
   <br/>
   {b}
   <button onClick={()=> setB(20)}>Change B</button>
   <br/>
   {c}
   <button onClick={()=> setC(30)}>Change C</button>
   </div>
  )
}
