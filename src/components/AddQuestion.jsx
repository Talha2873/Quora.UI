import React, { useState } from "react";

export default function AddQuestion({ isOpen, onClose, onSuccess }) {
  const [title, setTitle] = useState("");
  const [loading, setLoading] = useState(false);

  const user = JSON.parse(localStorage.getItem("user") || "{}");

  const handleSubmit = async () => {
    if (!title.trim()) {
      alert("Question cannot be empty");
      return;
    }

    if (!user?.id) {
      alert("User not found. Please login again.");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("https://localhost:7064/api/Question", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          userId: user.id,
          content: title,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        // 🔥 SHOW VALIDATION ERRORS
        if (data.errors) {
          const msg = Object.values(data.errors).flat().join("\n");
          throw new Error(msg);
        }

        throw new Error(data.message || data.title || "Failed to post");
      }

      // ✅ SUCCESS
      setTitle("");
      onClose();
      onSuccess();

    } catch (err) {
      console.error("POST ERROR:", err);
      alert(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center z-50">
      <div className="bg-white w-full max-w-2xl rounded-xl p-6 shadow-lg">

        <div className="flex justify-between mb-4">
          <h2 className="font-semibold">Add Question</h2>
          <button onClick={onClose}>✖</button>
        </div>

        <textarea
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full h-32 p-3 border rounded-lg"
          placeholder="Ask your question..."
        />

        <div className="flex justify-end mt-4 gap-3">
          <button onClick={onClose}>Cancel</button>
          <button
            onClick={handleSubmit}
            disabled={loading}
            className="bg-blue-600 text-white px-4 py-2 rounded"
          >
            {loading ? "Posting..." : "Add question"}
          </button>
        </div>
      </div>
    </div>
  );
}