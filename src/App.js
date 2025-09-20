import "./App.css";
import ManHinhMayTinh from "./ManHinhMayTinh";
import NutBamMayTinh from "./NutBamMayTinh";
import { useState } from "react";

function App() {
  const [textManHinh, setTextManHinh] = useState("");

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <ManHinhMayTinh textManHinh={textManHinh} />
      <NutBamMayTinh
        textManHinh={textManHinh}
        setTextManHinh={setTextManHinh}
        danhSachNut={["1", "2", "3", "+", "-", "Clear", "="]}
      />
      <NutBamMayTinh
        textManHinh={textManHinh}
        setTextManHinh={setTextManHinh}
        danhSachNut={["5", "6", "7", "*", "/"]}
      />
      <NutBamMayTinh
        textManHinh={textManHinh}
        setTextManHinh={setTextManHinh}
        danhSachNut={["8", "9", "10"]}
      />
      {/* <NutBamMayTinh /> */}
    </div>
  );
}

export default App;
