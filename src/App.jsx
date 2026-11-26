import {
 BrowserRouter,
 Routes,
 Route
} from "react-router-dom";

import Splash from "./pages/Splash";
import Home from "./pages/Home";
import LearnPlastic from "./pages/LearnPlastic";
import Challenge from "./pages/Challenge";
import Results from "./pages/Results";

function App() {
 return (
  <BrowserRouter>
   <Routes>
    <Route path="/" element={<Splash />} />
    <Route path="/home" element={<Home />} />
    <Route path="/plastic/:id" element={<LearnPlastic />} />
    <Route path="/challenge" element={<Challenge />} />
    <Route path="/results" element={<Results />} />
   </Routes>
  </BrowserRouter>
 );
}

export default App;