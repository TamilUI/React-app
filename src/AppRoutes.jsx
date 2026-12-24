import './App.css';

import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Headers from './React-tuto/Headers';
import Useeft from './React-tuto/Useefct';
import Showhide from './React-tuto/Showhide';
import Localstorage from "./React-tuto/Local_sessionstorage";
import Useref from "./React-tuto/Useref";
import Usecontect from "./React-tuto/Usecontext";
import Myusestate from "./React-tuto/Usestatets";
import Popu from "./React-tuto/Popup";
import Usecards from "./React-tuto/Usercard";
import Redux from "./React-tuto/Redux";
import Component2 from './React-tuto/Component2';


function AppRoutes() {
  return (
    <BrowserRouter>
      {/* 1. Navigation Menu */}
      <nav className="navbar">
        <Link className="nav-link"to="/">Home (Headers)</Link>
        <Link className="nav-link" to="/Myusestate">Myusestate</Link>
        <Link className="nav-link" to="/Useeft">useEffect</Link>
        <Link className="nav-link" to="/Showhide">Show / Hide</Link>
        <Link className="nav-link" to="/Localstorage">Local - Seeion / Storage</Link>
        <Link className="nav-link" to="/Useref">useRef</Link>
        <Link className="nav-link" to="/Component2">Usecontext</Link>
        <Link className="nav-link" to="/Popu">Popu</Link>
        <Link className="nav-link" to="/Usecards">Usecards</Link>
        <Link className="nav-link" to="/Redux">Redux</Link>
      </nav>

      {/* 2. Change Component */}
      <Routes>
        <Route path="/" element={<Headers />} />
        <Route path="/Myusestate" element={<Myusestate />} />
        <Route path="/Useeft" element={<Useeft />} />
        <Route path="/Showhide" element={<Showhide />} />
        <Route path="/Localstorage" element={<Localstorage />} />
        <Route path="/Useref" element={<Useref />} />
        <Route path="/Component2" element={<Component2 />} />
        <Route path="/Popu" element={<Popu />} />
        <Route path="/Usecards" element={<Usecards />} />
        <Route path="/Redux" element={<Redux />} />
      </Routes>
    </BrowserRouter>
  );
}

export default AppRoutes;


