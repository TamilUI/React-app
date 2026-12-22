import './App.css';
// import { Content } from './learning/content';
// import { Header } from './learning/Header';
// import { Sidebar } from './learning/sidebar';
// import Student from './learning/Student';

// import { Cart } from './learning/Cart';
// import { Register } from './learning/Register';
// import { Usestate} from './learning/Usestate';
// import { Ueffect } from './learning/Ueffect';
// import { Nave } from './learning/nave';
// import SignupForm from './learning/SignupForm';
import Headers from './React-tuto/Headers';
import Usecards from './React-tuto/Usercard';
import Usestates from './React-tuto/Usestatets';



function App() {
  return (
    <>
   <Headers/>
   <Usecards name="Tamil" age={22} Dob={"14/05/1992"}/>
   <Usestates/> 
  
     </>

  );
}

export default App;
