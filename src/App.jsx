import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./App.css";
import {Home} from "./Pages/Home/Home";
import MyEducation from "./Pages/MyEducation/MyEducation";



function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/MyEducation" element={<MyEducation />} />
        

  
      </Routes>
    </BrowserRouter>
  );
}

export default App;
//  import {Home} from "./Pages/Home/Home";
// import MyEducation from "./Pages/MyEducation/MyEducation";
//  function App(){
//   return(
//     <div>
//       <Home/>
//       <MyEducation/>
//     </div>

//   );
// }

// export default App;