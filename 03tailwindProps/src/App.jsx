import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import Card from "./components/Card";

function App() {
  const [count, setCount] = useState(0);

  let myObj = { name: "Ayaan",
  };
  let myObj2 = { channelOP: "SomeOp",
  course: "SomeCourse" };

  let newArr = [1, 2, 3, 4, 5];

  return (
    <>
      <h1 className="bg-green-400 text-black p-4 rounded-4xl mb-4">Tailwind Test</h1>
      <Card channel="chaiAurCode" someObj={myObj} someArr={newArr} />
      <Card channel="ALLKJ" someObj={myObj2} />
    </>
  );
}

export default App;
