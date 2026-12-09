import { Routes, Route } from "react-router";
import Navbar from "./layouts/Navbar";
import HoverCrad from "./components/HoverCrad";
const App = () => {
  return (
    <Routes>
      <Route element={<Navbar />}>
        <Route path="/" element={<HoverCrad />} />
      </Route>
    </Routes>
  );
};
export default App;
