import React, { useEffect, useRef, useState } from "react";

export default function Profile() {
  const user = JSON.parse(localStorage.getItem("user"));

  const [profile, setProfile] = useState(null);
  const [posts, setPosts] = useState([]);
  const [content, setContent] = useState("");
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);

  const fileInputRef = useRef();

  // ✅ LOAD PROFILE + POSTS
  useEffect(() => {
    if (!user) return;

    // profile
    fetch(`https://localhost:7064/api/User/${user.id}`)
      .then(res => res.json())
      .then(data => setProfile(data))
      .catch(err => console.error(err));

    // ✅ FIXED ENDPOINT
    fetch(`https://localhost:7064/api/Question/user/${user.id}`)
      .then(res => res.json())
      .then(data => setPosts(data))
      .catch(err => console.error(err));

  }, []);

  // ✅ OPEN CAMERA / GALLERY
  const handlePickImage = () => {
    fileInputRef.current.click();
  };

  // ✅ HANDLE IMAGE SELECT
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    setImage(file);

    if (file) {
      setPreview(URL.createObjectURL(file));
    }
  };

  // ✅ ADD POST (FIXED)
  const handlePost = async () => {
    if (!content.trim()) {
      alert("Write something first");
      return;
    }

    const formData = new FormData();
    formData.append("content", content);
    formData.append("userId", user.id);

    if (image) {
      formData.append("image", image);
    }

    try {
      const res = await fetch("https://localhost:7064/api/Question/upload", {
        method: "POST",
        body: formData,
      });

      if (!res.ok) {
        const err = await res.text();
        console.error(err);
        alert("Upload failed");
        return;
      }

      const data = await res.json();
      console.log("Saved:", data);

      // ✅ RESET
      setContent("");
      setImage(null);
      setPreview(null);

      // ✅ RELOAD POSTS (FIXED ENDPOINT)
      const refresh = await fetch(
        `https://localhost:7064/api/Question/user/${user.id}`
      );
      const updated = await refresh.json();
      setPosts(updated);

    } catch (err) {
      console.error(err);
      alert("Something went wrong");
    }
  };

  if (!profile) return <p>Loading...</p>;

  return (
    <div className="max-w-2xl mx-auto">

      {/* PROFILE */}
      <div className="bg-white p-6 rounded-xl shadow-sm mb-4">
        <div className="flex items-center gap-4">
          <img
            src={profile.avatar}
            className="w-20 h-20 rounded-full"
            alt=""
          />

          <div>
            <h2 className="text-xl font-bold">{profile.name}</h2>
            <p className="text-gray-500">ID: {profile.id}</p>
            <p className="text-gray-600">
              Interest: {profile.interest || "None"}
            </p>
          </div>
        </div>
      </div>

      {/* ADD POST */}
      <div className="bg-white p-4 rounded-xl shadow-sm mb-4">

        <input
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Share something..."
          className="w-full px-4 py-2 bg-gray-100 rounded-full"
        />

        {/* IMAGE BUTTON */}
        <button
          onClick={handlePickImage}
          className="mt-3 text-blue-600"
        >
          📷 Add Photo
        </button>

        {/* HIDDEN INPUT */}
        <input
          type="file"
          accept="image/*"
          capture="environment"
          ref={fileInputRef}
          onChange={handleImageChange}
          className="hidden"
        />

        {/* PREVIEW */}
        {preview && (
          <img
            src={preview}
            className="mt-3 rounded-lg max-h-[300px]"
            alt=""
          />
        )}

        <button
          onClick={handlePost}
          className="mt-3 bg-blue-600 text-white px-4 py-2 rounded"
        >
          Post
        </button>
      </div>

      {/* POSTS */}
      {posts.map(post => (
        <div key={post.id} className="bg-white p-4 rounded-xl shadow-sm mb-3">
          <p>{post.content}</p>

          {post.imageUrl && (
            <img
              src={`https://localhost:7064/${post.imageUrl}`}
              className="mt-2 rounded-lg"
              alt=""
            />
          )}
        </div>
      ))}

    </div>
  );
}