import { DataContext } from "./DataContext";
import Popu from "./Popup";

function Component2() {
    const myData = "வணக்கம்! நான் 2-வது Component-லிருந்து வருகிறேன்.";
    return (
        <DataContext.Provider value={myData}>


            <Popu />

        </DataContext.Provider>
    );
}

export default Component2;
