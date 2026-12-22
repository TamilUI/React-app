import {useState } from 'react';

export function Myusestate  (){

    const [count,setCount] = useState (0);



    return(

        <div>

            <h1>/////This is a simple React usestate component/////</h1>

            <h1>Count:{count}</h1>

            <button onClick={()=>setCount(count + 1)}>Click me +</button>
            <button onClick={()=>setCount(count - 1)}>Click me -</button>
            <button onClick={()=>setCount(0)}>Reset 0</button>

        </div>


    )
    


}


export default Myusestate ;









