import { Routes, Route } from "react-router-dom";
import Headers from './React-tuto/Headers';
import Useeft from './React-tuto/Useefct';
import Showhide from './React-tuto/Showhide';
import { BrowserRouter, Link } from "react-router-dom";

function AppRoutes() {
  return (
     <BrowserRouter>
    <Routes>
      <Route path="/" element={<Headers />} />
      <Route path="/Useeft" element={<Useeft />} />
      <Route path="/Showhide" element={<Showhide />} />
    </Routes>
    </BrowserRouter>
  );
}

export default AppRoutes;
