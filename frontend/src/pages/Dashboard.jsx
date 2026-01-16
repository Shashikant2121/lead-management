import { useEffect, useState } from "react";
import api from "../api/axios";
import LeadTable from "../Components/LeadTable";

const Dashboard = () => {
  const [stats, setStats] = useState({
    total: 0,
    converted: 0,
    pending: 0,
  });

  useEffect(() => {
    api.get("/leads/stats").then((res) => setStats(res.data));
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold mb-6">Lead Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <Card title="Total Leads" value={stats.total} color="text-blue-600" />
        <Card
          title="Converted"
          value={stats.converted}
          color="text-green-600"
        />
        <Card title="Pending" value={stats.pending} color="text-orange-500" />
      </div>

      <LeadTable />
    </div>
  );
};

const Card = ({ title, value, color }) => (
  <div className="bg-white p-5 rounded-lg shadow">
    <p className="text-gray-500 text-sm">{title}</p>
    <h2 className={`text-2xl font-bold ${color}`}>{value}</h2>
  </div>
);

export default Dashboard;
