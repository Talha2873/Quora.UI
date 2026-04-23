import React, { useEffect, useState } from "react";
import AddQuestion from "./AddQuestion";

export default function Feed() {
  const [posts, setPosts] = useState([]);
  const [suggestions, setSuggestions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);

  const user = JSON.parse(localStorage.getItem("user") || "{}");

  useEffect(() => {
    if (!user?.id) return;

    loadFeed();
    loadSuggestions();
  }, [user?.id]);

  // ✅ LOAD FEED
  const loadFeed = async () => {
    try {
      const res = await fetch(`https://localhost:7064/api/Feed/${user.id}`);
      const data = await res.json();
      setPosts(data);
    } catch (err) {
      console.error("Feed error:", err);
    } finally {
      setLoading(false);
    }
  };

  // ✅ LOAD SUGGESTIONS
  const loadSuggestions = async () => {
    try {
      const res = await fetch(
        `https://localhost:7064/api/Follow/suggest/${user.id}`
      );
      const data = await res.json();
      setSuggestions(data);
    } catch (err) {
      console.error("Suggestion error:", err);
    }
  };

  // ✅ VOTE
  const handleVote = async (questionId, value) => {
    try {
      await fetch(
        `https://localhost:7064/api/Vote?userId=${user.id}&questionId=${questionId}&value=${value}`,
        { method: "POST" }
      );

      loadFeed();
    } catch (err) {
      console.error(err);
    }
  };

  // ✅ FOLLOW USER
  const handleFollow = async (id) => {
    try {
      const res = await fetch(
        `https://localhost:7064/api/Follow?followerId=${user.id}&followingId=${id}`,
        { method: "POST" }
      );

      if (!res.ok) {
        const msg = await res.text();
        console.error("Follow failed:", msg);
        return;
      }

      setSuggestions((prev) => prev.filter((u) => u.id !== id));
      loadFeed();
    } catch (err) {
      console.error("Follow error:", err);
    }
  };

  return (
    <div className="flex gap-4 w-full">

      {/* LEFT: FEED */}
      <div className="flex-1">

        {/* ✅ ASK BOX (FIXED) */}
        <div className="bg-white rounded-xl p-4 shadow-sm mb-4">
          <input
            onClick={() => setShowModal(true)}
            placeholder="What do you want to ask or share?"
            className="w-full px-4 py-2 bg-gray-100 rounded-full outline-none cursor-pointer"
            readOnly
          />
        </div>

        {loading && <p>Loading feed...</p>}

        {!loading && posts.length === 0 && (
          <p className="text-gray-500">No posts yet. Follow someone!</p>
        )}

        {posts.map((post) => (
          <div key={post.id} className="bg-white rounded-xl p-4 shadow-sm mb-4">

            {/* USER */}
            <div className="flex items-center gap-2 mb-2">
              <img
                src={post.userAvatar || "https://i.pravatar.cc/40"}
                alt=""
                className="w-8 h-8 rounded-full"
              />
              <h3 className="font-semibold">
                {post.userName && post.userName.trim() !== ""
                  ? post.userName
                  : "Unknown User"}
              </h3>
            </div>

            {/* CONTENT */}
            <p className="text-gray-700 mt-2">{post.content}</p>

            {/* IMAGE */}
            {post.imageUrl && (
              <img
                src={post.imageUrl}
                alt=""
                className="mt-4 rounded-lg w-full max-h-[400px] object-cover"
              />
            )}

            {/* VOTES */}
            <p className="mt-2 text-sm text-gray-500">
              Votes: {post.votes}
            </p>

            {/* ACTIONS */}
            <div className="flex gap-6 mt-4 text-sm text-gray-600">
              <button onClick={() => handleVote(post.id, 1)}>👍 Upvote</button>
              <button onClick={() => handleVote(post.id, -1)}>👎 Downvote</button>
              <button>Answer</button>
              <button>Share</button>
            </div>
          </div>
        ))}
      </div>

      {/* RIGHT: SUGGESTIONS */}
      <div className="w-[300px]">
        <div className="bg-white p-4 rounded-xl shadow-sm">
          <h3 className="font-semibold mb-3">Suggestions for you</h3>

          {suggestions.length === 0 && (
            <p className="text-gray-500 text-sm">No suggestions</p>
          )}

          {suggestions.map((u) => (
            <div key={u.id} className="flex items-center justify-between mb-3">

              <div className="flex items-center gap-2">
                <img
                  src={u.avatar || "https://i.pravatar.cc/40"}
                  alt=""
                  className="w-8 h-8 rounded-full"
                />
                <span className="text-sm">
                  {u.name && u.name.trim() !== "" ? u.name : "User"}
                </span>
              </div>

              <button
                onClick={() => handleFollow(u.id)}
                className="text-blue-600 text-sm font-semibold"
              >
                Follow
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* ✅ MODAL (IMPORTANT PART) */}
      <AddQuestion
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        onSuccess={loadFeed}
      />
    </div>
  );
}