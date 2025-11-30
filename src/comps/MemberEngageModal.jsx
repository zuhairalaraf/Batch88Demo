// src/comps/MemberEngageModal.jsx
import React, { useState, useEffect } from "react";
import ReactDOM from "react-dom";
import { API_URL } from "../config";

const MemberEngageModal = ({ onClose }) => {
  const [members, setMembers] = useState([]);
  const [error, setError] = useState("");

  const fetchMembers = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await fetch(`${API_URL}/api/users`, {
        headers: { "x-auth-token": token },
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.msg || "Failed to fetch members");
      } else {
        setMembers(data);
      }
    } catch (err) {
      console.error(err);
      setError("An error occurred");
    }
  };

  useEffect(() => {
    fetchMembers();
  }, []);

  const handleSort = (criteria) => {
    const sorted = [...members].sort((a, b) =>
      a[criteria].localeCompare(b[criteria])
    );
    setMembers(sorted);
  };

  // Define the modal content that we want to render via the portal.
  const modalContent = (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
      <div className="bg-white w-11/12 md:w-2/3 lg:w-1/2 p-6 rounded-lg relative">
        <button onClick={onClose} className="absolute top-2 right-2 text-xl font-bold">
          &times;
        </button>
        <h2 className="text-3xl font-bold mb-4">Members</h2>
        <div className="flex space-x-4 mb-4">
          <button
            onClick={() => handleSort("major")}
            className="bg-[#800000] text-white py-1 px-3 rounded hover:bg-[#9b0000] transition"
          >
            Sort by Major
          </button>
          <button
            onClick={() => handleSort("residence")}
            className="bg-[#800000] text-white py-1 px-3 rounded hover:bg-[#9b0000] transition"
          >
            Sort by Residence
          </button>
        </div>
        {error && <p className="text-red-500">{error}</p>}
        <div className="overflow-y-auto max-h-96">
          <table className="w-full text-left">
            <thead>
              <tr>
                <th className="border-b py-2">Name</th>
                <th className="border-b py-2">Email</th>
                <th className="border-b py-2">Major</th>
                <th className="border-b py-2">Residence</th>
              </tr>
            </thead>
            <tbody>
              {members.map((member) => (
                <tr key={member._id}>
                  <td className="py-2">
                    {member.firstName} {member.lastName}
                  </td>
                  <td className="py-2">{member.email}</td>
                  <td className="py-2">{member.major}</td>
                  <td className="py-2">{member.residence}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  // Render the modal content into document.body using React Portal.
  return ReactDOM.createPortal(modalContent, document.body);
};

export default MemberEngageModal;
