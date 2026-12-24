import { useState, useRef } from "react";

function Useref() {

  const countRef = useRef(0);
  const [render, setRender] = useState(false); 

  const handleClick = () => {
    countRef.current = countRef.current + 1;
    console.log("Clicked times:", countRef.current);
  };

  return (
    <div style={{ padding: "20px" }}>
      {/* இங்கே .current கண்டிப்பா சேர்க்கணும் */}
      <h3>{countRef.current}</h3>
      <button onClick={handleClick}>Click Me (Check Console)</button>
        <button onClick={() => setRender(!render)}>Refresh UI</button>
    </div>
  );
}

export default Useref;
