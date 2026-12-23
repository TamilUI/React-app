import {useState,useEffect } from 'react';
function Myusestate  (){
console.log("load main fucntion")
    const [count,setCount] = useState (0);
    const [name, setName]=useState ("");

    const handleAdd=(()=>setCount(count+1))
    const handleSubtract=(()=>setCount(count-1))
    const handleReset=(()=>setCount(0))
    const handleChangename=(()=> setName("Diya"))

    return(

        <div>

            <h1>/////This is a simple React usestate component/////</h1>

            <h1>Count:{count}</h1>
            { <h1>Name:{name}</h1>}

            {/* <button onClick={()=>setCount(count + 1)}>Add me +</button>{"  "}
            <button onClick={()=>setCount(count - 1)}>Subtract me -</button>{"  "}
            <button onClick={()=>setCount(0)}>Reset 0</button>{"  "}

            <input value={name} type="text" placeholder="Type your text here" onChange={(event)=>setName(event.target.value)} />{"  "}
            <button onClick={()=>setName("Diya")}>Change Name</button> */}

            <button onClick={handleAdd}>Add me +</button> {" "}
            <button onClick={handleSubtract}>Subtract me -</button>{" "}
            <button onClick={handleReset}>Reset</button>{" "}
            

            <input value={name} type="text" placeholder="Type your text here" onChange={(event)=>setName(event.target.value)} />{"  "}
            <button onClick={handleChangename}> Change data</button>

             <Fruites/>
           
       
       
        </div>


    )
    


}

// map methode used to list view//

function Fruites(){
const fruits =["apple", "orange", "mango"]
const users = [
    { id: 101, name: "தமிழ்", role: "UI/UX Designer" },
    { id: 102, name: "தியா", role: "React Developer" },
    { id: 103, name: "அருண்", role: "Backend Developer" }
  ];

if(users.length > 0){
  <p>No users found</p>
}


return(
<div>
    <ul>
        {fruits.map((item, index)=>(

            <li key={index}>{item}</li>

        ))}
    </ul>




<table border="1" >
  <thead>
    <tr>
      <th>Name</th>
      <th>Role</th>
    </tr>
  </thead>
  <tbody>
    {users.map((item) => (
      <tr key={item.id}>
        <td>{item.name}</td>
        <td>{item.role}</td>
      </tr>
    ))}
  </tbody>
</table>





</div>
)

}




export default Myusestate ;









