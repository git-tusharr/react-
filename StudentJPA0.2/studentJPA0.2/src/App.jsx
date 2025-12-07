import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Layout from "./Layout";
import Insert from "./Pages/Insert";
import Pagination from "./Pages/Pagination";
import Filter from "./Pages/Filter";
import Sort from "./Pages/Sort";
import Display from "./Pages/Display";

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}> |
          <Route path="Insert" element={<Insert />} />  |
          <Route path="Display" element={<Display />} />  |
          <Route path="Sort" element={<Sort />} />  |
          <Route path="Filter" element={<Filter />} />  |
          <Route path="Pagination" element={<Pagination />} />
        </Route>
      </Routes>
    </Router>
  );
};

export default App;
