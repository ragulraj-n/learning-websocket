import { useEffect } from "react";
import { createConnection } from "./components/socket";


const App = () =>{
  const socket = createConnection();

  useEffect(()=>{
    socket.emit("joinChat");
  },[])
}

export default App;