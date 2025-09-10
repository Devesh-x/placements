import React, { useState } from "react";
import { FaLink, FaUserCircle } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

function Home({ setUrls, urls }) {
  const [url, setUrl] = useState("");
  const [shortUrl, setShortUrl] = useState("");
  const [showPopup, setShowPopup] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  // Simple URL validation function
  const isValidUrl = (string) => {
    try {
      new URL(string);
      return true;
    } catch (_) {
      return false;
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!isValidUrl(url)) {
      setError("Please enter a valid URL.");
      return;
    }
    setError("");
    const newShort = "https://short.ly/" + Math.random().toString(36).substring(7);
    const now = new Date();
    const expiry = new Date(now.getTime() + 10 * 60 * 1000); // 10 minutes from now
    const updatedUrls = [
      {
        original: url,
        short: newShort,
        expiry: expiry.toLocaleString(),
        clicks: 0
      },
      ...urls
    ].slice(0, 5);
    setShortUrl(newShort);
    setUrls(updatedUrls);
    setUrl("");
    setShowPopup(true);
    setTimeout(() => setShowPopup(false), 3000); // Popup visible for 3 seconds
  };

  const handleLoginClick = () => {
    navigate("/login");
  };

  return (
    <div style={{ maxWidth: 400, margin: "60px auto", padding: 24, boxShadow: "0 2px 8px #eee", borderRadius: 8 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
        <span style={{ fontSize: 40, textAlign: "center" }}>
          <FaLink />
        </span>
        <span style={{ fontSize: 36, cursor: "pointer" }} title="Login" onClick={handleLoginClick}>
          <FaUserCircle />
        </span>
      </div>
      <h2 style={{ textAlign: "center" }}>URL Shortener</h2>
      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        <input
          type="url"
          placeholder="Paste your long URL here"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          required
          style={{ padding: 8, fontSize: 16, borderRadius: 4, border: "1px solid #ccc" }}
        />
        <button type="submit" style={{ padding: 10, fontSize: 16, borderRadius: 4, background: "#007bff", color: "#fff", border: "none" }}>
          Shorten URL
        </button>
        {error && (
          <span style={{ color: "red", textAlign: "center", marginTop: 8 }}>{error}</span>
        )}
      </form>
      {shortUrl && (
        <div style={{ marginTop: 24, textAlign: "center" }}>
          <p>Your shortened URL:</p>
          <span style={{ color: "#007bff", fontWeight: "bold" }}>
            {shortUrl}
          </span>
        </div>
      )}
      {showPopup && (
        <div style={{
          position: "fixed",
          top: "20px",
          left: "50%",
          transform: "translateX(-50%)",
          background: "#007bff",
          color: "#fff",
          padding: "12px 24px",
          borderRadius: 8,
          boxShadow: "0 2px 8px #aaa",
          zIndex: 1000,
          fontWeight: "bold"
        }}>
          This shortened URL is valid for 10 minutes only!
        </div>
      )}
    </div>
  );
}

export default Home;