import { Routes, Route } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import LeadDetails from "./pages/LeadDetails";
import AddLead from "./pages/AddLead";

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Dashboard />} />
      <Route path="/lead/:id" element={<LeadDetails />} />
      <Route path="/add-lead" element={<AddLead />} />
    </Routes>
  );
};

export default App;
