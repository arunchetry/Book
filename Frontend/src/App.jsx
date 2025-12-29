import Home from "./Home/HomeTemp";
import Courses from "./courses/courses";
import Signup from "./Signup/Signup";
import Freebook from "./components/Freebook";
import { Routes , Route } from "react-router-dom";

function App() {
  return (
    
      <div className="bg-slate-900 text-white min-h-screen">

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/course" element={<Courses />} />
          <Route path="/signup" element={<Signup />} />
             <Route path="/freebook" element={<Freebook />} />
        </Routes>
      </div>
    
  );
}

export default App;