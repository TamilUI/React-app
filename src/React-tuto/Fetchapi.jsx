import { useEffect, useState } from "react";

function FetchApi() {
//Get
const  [user , setUser]=useState([]);    
const [loading , setLoading] =useState(true)
const [error , setError]=useState(null)

//POST

const [name, setName] = useState("");
const [email, setEmail] = useState("");
const [loadings, setLoadings] = useState(false);
const [successMsg, setSuccessMsg] = useState("");


useEffect(()=>{

async function getuser() {

   try{

    const response = await fetch("https://jsonplaceholder.typicode.com/users")

    if (!response.ok) {
          throw new Error("Data edukka mudiyala!");
    }


    const data = await response.json();
    setUser(data);

   }

   catch(err){
    console.log("data not fetching", err)
    setError(err.message);
   }
   finally{
    setLoading(false);
   }


} 
 getuser();








    
},[])

async function handleSubmit(e) {
    e.preventDefault(); // Page refresh aaguratha thadukkum
    setLoadings(true);
    setSuccessMsg("");

    try {
      const response = await fetch("https://jsonplaceholder.typicode.com/users", {
        method: "POST", // 1. Method
        headers: {
          "Content-Type": "application/json", // 2. Data format
        },
        body: JSON.stringify({
          name: name,
          email: email, // 3. Namma anuppura data
        }),
      });

      const data = await response.json();
      console.log("Server Response:", data);

      setSuccessMsg(`User Created! ID: ${data.id}, Name: ${data.name}`);
      setName(""); // Input box-ah empty panrom
      setEmail("");
    } catch (error) {
      console.log("Error:", error);
    } finally {
      setLoadings(false);
    }
  }


    
return(


    <>
<div>
      <h3>Create New User (POST Method)</h3>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <br /><br />
        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <br /><br />
        <button type="submit" disabled={loading}>
          {loading ? "Saving..." : "Submit"}
        </button>
      </form>

      {successMsg && <p style={{ color: "green" }}>{successMsg}</p>}
    </div>





{loading ?(

  <h3>Loading aaguthu...</h3>

):error ?(
<h3 style={{ color: "red" }}>Error: {error}</h3>
):(

  <div>
  <h3>API fetching</h3>

    {user.map((item)=>(
       <p key={item.id}>{item.username},{item.name},{item.addresss?.geo.lat} </p>
    ))}
    </div>  
    )
}
    </>
)
    
}

export default FetchApi;