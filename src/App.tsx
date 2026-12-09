import { Routes, Route } from "react-router";
import Navbar from "./layouts/Navbar";
import HoverCrad from "./components/HoverCrad";
import Mio from "./layouts/Mio";
import Mugi from "./layouts/Mugi";
import Yui from "./layouts/Yui";
const App = () => {
  return (
    <Routes>
      <Route element={<Navbar />}>
        <Route path="/" element={<HoverCrad />} />
        <Route path="/mio" element={<Mio />} />
        <Route path="/mugi" element={<Mugi />} />
        <Route path="/yui" element={<Yui />} />
      </Route>
    </Routes>
  );
};
export default App;
