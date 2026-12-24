import { useSelector} from 'react-redux';

function Headers(){

//Redux sharing props///
const appleCount = useSelector((state) => state.fridge.apples);
console.log(appleCount)

//Redux sharing props///


const name="tamil";
const age=22;
const DOB="4/05/1992"

    return (
            <div>
                <p>/////This is a simple React component/////</p>
            <h1>This is my first React component</h1>
            <p>My name is : {name}</p>
            <p>My age is :  {age}</p>
            <p>My dob is  : {DOB}</p>

//Redux sharing props///

            <div>{appleCount}</div>

//Redux sharing props///
            </div>
    )


   
}

export default Headers;