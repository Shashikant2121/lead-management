import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../api/axios";

const LeadDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [lead, setLead] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchLead = async () => {
      try {
        const res = await api.get(`/leads/${id}`);
        setLead(res.data);
      } catch (err) {
        console.error("Failed to load lead");
      } finally {
        setLoading(false);
      }
    };

    fetchLead();
  }, [id]);

  if (loading) return <p className="p-6">Loading...</p>;
  if (!lead) return <p className="p-6">Lead not found</p>;

  return (
    <div className="p-6 max-w-xl mx-auto">
      <button onClick={() => navigate(-1)} className="mb-4 text-blue-600">
        ← Back
      </button>

      <div className="border rounded-lg p-6 shadow">
        <h1 className="text-2xl font-bold mb-4">{lead.name}</h1>

        <p className="mb-2">
          <strong>Email:</strong> {lead.email}
        </p>

        <p className="mb-2">
          <strong>Status:</strong>{" "}
          <span className="px-2 py-1 rounded bg-gray-100">{lead.status}</span>
        </p>

        <p>
          <strong>Created At:</strong>{" "}
          {new Date(lead.createdAt).toLocaleDateString()}
        </p>
      </div>
    </div>
  );
};

export default LeadDetails;
