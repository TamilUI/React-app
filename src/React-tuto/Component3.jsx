import { useContext } from "react";
import { DataContext } from "./DataContext";

function Component3() {
  const receivedData = useContext(DataContext);

  return (
    <div style={{ border: "2px solid red", padding: "15px", marginTop: "10px" }}>
      <h4>Component 3 - டேட்டாவை நேரடியாகப் பெற்றுவிட்டேன்!</h4>
      <p style={{ color: "red", fontWeight: "bold" }}>
        கிடைத்த தகவல்: {receivedData}
      </p>
    </div>
  );
}

export default Component3;
