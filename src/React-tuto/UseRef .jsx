import { useEffect, useRef } from "react";

function AutoFocusInput() {

   const countRef = useRef(0);

  const handleClick = () => {
    // மதிப்பை 1 கூட்டுகிறோம் (ஆனால் திரை Re-render ஆகாது!)
    countRef.current = countRef.current + 1;
    
    // Console-ல் மட்டும் எத்தனை முறை கிளிக் செய்தோம் எனப் பார்க்கலாம்
    console.log("Clicked times:", countRef.current);
  };

  return (
    <div style={{ padding: "20px" }}>
      <button onClick={handleClick}>Click Me (Check Console)</button>
    </div>
  );
}

export default AutoFocusInput;
