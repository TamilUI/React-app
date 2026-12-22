 function Usecards(props){


        return(

            <div>

                <h3>/////This Props methode for passing data parent to child/////</h3>
                <ul style={{listStyleType:" none", border:"2px solid black", width:"300px", padding:"10px"}}>
                    <li>My name is :{props.name}</li>
                    <li>My age is : {props.age}</li>
                    <li>My dob is : {props.Dob}</li>
                </ul>
            </div>

        )

    }

    export default Usecards;