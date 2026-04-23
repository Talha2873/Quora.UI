import React, { useEffect, useState } from "react";

export default function Suggestions() {
  const [users, setUsers] = useState([]);

  const currentUser = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    fetch(`https://localhost:7064/api/Follow/suggest/${currentUser.id}`)
      .then(res => res.json())
      .then(data => setUsers(data));
  }, []);

  const handleFollow = async (id) => {
    await fetch(
      `https://localhost:7064/api/Follow?followerId=${currentUser.id}&followingId=${id}`,
      { method: "POST" }
    );

    // remove followed user from suggestions
    setUsers(users.filter(u => u.id !== id));
  };

  return (
    <div className="bg-white p-4 rounded-xl shadow-sm">
      <h3 className="font-semibold mb-3">Suggestions</h3>

      {users.map(user => (
        <div key={user.id} className="flex justify-between items-center mb-2">
          <span>{user.name}</span>

          <button
            onClick={() => handleFollow(user.id)}
            className="text-blue-600 text-sm"
          >
            Follow
          </button>
        </div>
      ))}
    </div>
  );
}