// src/comps/MemberDrawer.jsx
import React, { useState, useEffect } from "react";
import { API_URL } from "../config";

const MemberDrawer = ({ onClose }) => {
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

  return (
    <div className="fixed inset-0 z-50 flex">
      {/* Overlay: clicking this closes the drawer */}
      <div className="w-full h-full bg-black bg-opacity-50" onClick={onClose}></div>

      {/* Drawer */}
      <div className="relative w-80 max-w-full bg-white h-full transform transition-transform duration-300 ease-in-out">
        <button onClick={onClose} className="absolute top-4 right-4 text-xl font-bold">
          &times;
        </button>
        <div className="p-4">
          <h2 className="text-2xl font-bold mb-4">Members</h2>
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
          <div className="overflow-y-auto max-h-[calc(100%-120px)]">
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
                    <td className="py-2">{member.firstName} {member.lastName}</td>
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
    </div>
  );
};

export default MemberDrawer;
