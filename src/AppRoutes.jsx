import './App.css';
import { BrowserRouter, Routes, Route, Navigate, Link } from "react-router-dom";
import { useState } from 'react';

import Headers from './React-tuto/Headers';
import Useeft from './React-tuto/Useefct';
import Showhide from './React-tuto/Showhide';
import Localstorage from "./React-tuto/Local_sessionstorage";
import Useref from "./React-tuto/Useref";
import Myusestate from "./React-tuto/Usestatets";
import Popu from "./React-tuto/Popup";
import Usecards from "./React-tuto/Usercard";
import Redux from "./React-tuto/Redux";
import Component2 from './React-tuto/Component2';
import FetchApi from './React-tuto/Fetchapi';
import Login from './Login';

// 1. Ellaa menu & routes-ayum ore array-la vachikkalam
const menuItems = [
  { path: "/", label: "Home (Headers)", element: <Headers /> },
  { path: "/Myusestate", label: "Myusestate", element: <Myusestate /> },
  { path: "/Useeft", label: "useEffect", element: <Useeft /> },
  { path: "/Showhide", label: "Show / Hide", element: <Showhide /> },
  { path: "/Localstorage", label: "Local - Session / Storage", element: <Localstorage /> },
  { path: "/Useref", label: "useRef", element: <Useref /> },
  { path: "/Component2", label: "Usecontext", element: <Component2 /> },
  { path: "/Popu", label: "Popu", element: <Popu /> },
  { path: "/Usecards", label: "Usecards", element: <Usecards /> },
  { path: "/Redux", label: "Redux", element: <Redux /> },
  { path: "/FetchApi", label: "Fetch-Api", element: <FetchApi /> },
];

function AppRoutes() {
  // Note: Inga "true" nu irukkanum!
  const [isLoggedIn, setIsLoggedIn] = useState(
    localStorage.getItem("isLoggedIn") === "true"
  );

  function handleLogout() {
    localStorage.removeItem("isLoggedIn");
    setIsLoggedIn(false);
  }

  return (
    <BrowserRouter>
      {/* 2. Login aagalana direct-ah Login page mattum dhaan kaattum */}
      {!isLoggedIn ? (
        <Routes>
          <Route path="/login" element={<Login setIsLoggedIn={setIsLoggedIn} />} />
          <Route path="*" element={<Navigate to="/login" />} />
        </Routes>
      ) : (
        /* 3. Login aayiruntha Navbar + Ellaa Pages-um work aagum */
        <>
          <nav className="navbar">
            {menuItems.map((item) => (
              <Link key={item.path} className="nav-link" to={item.path}>
                {item.label}
              </Link>
            ))}
            <button style={{ cursor: "pointer", padding: "9px" }} onClick={handleLogout}>
              Logout
            </button>
          </nav>

          <Routes>
            {menuItems.map((item) => (
              <Route key={item.path} path={item.path} element={item.element} />
            ))}
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </>
      )}
    </BrowserRouter>
  );
}

export default AppRoutes;
