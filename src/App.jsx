import "./App.css";
import myRouter from "./router";
import { RouterProvider } from "react-router-dom";

function App() {
  return (
    <div className="wrapper">
      <RouterProvider router={myRouter} />
    </div>
  );
}

export default App;
