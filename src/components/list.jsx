import React from "react";

function List({ urls, setUrls }) {
  const handleClick = (idx) => {
    const updated = urls.map((item, i) =>
      i === idx ? { ...item, clicks: item.clicks + 1 } : item
    );
    setUrls(updated);
  };

  return (
    <div style={{ maxWidth: 400, margin: "40px auto", padding: 24, boxShadow: "0 2px 8px #eee", borderRadius: 8, background: "#fafcff" }}>
      <h3 style={{ textAlign: "center", color: "#007bff" }}>Shortened URLs</h3>
      <ul style={{ listStyle: "none", padding: 0 }}>
        {urls.length === 0 ? (
          <li style={{ textAlign: "center", color: "#888" }}>No URLs shortened yet.</li>
        ) : (
          urls.map((item, idx) => (
            <li key={idx} style={{ marginBottom: 12, background: "#f7f7f7", padding: 10, borderRadius: 4, boxShadow: "0 1px 4px #eee" }}>
              <div>
                <span style={{ fontWeight: "bold", color: "#333" }}>Original:</span>{" "}
                <span style={{ color: "#555" }}>{item.original}</span>
              </div>
              <div>
                <span style={{ fontWeight: "bold", color: "#333" }}>Shortened:</span>{" "}
                <a
                  href={item.short}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: "#007bff", fontWeight: "bold" }}
                  onClick={() => handleClick(idx)}
                >
                  {item.short}
                </a>
              </div>
              <div>
                <span style={{ fontWeight: "bold", color: "#333" }}>Expiry:</span>{" "}
                <span style={{ color: "#d9534f" }}>{item.expiry}</span>
              </div>
              <div>
                <span style={{ fontWeight: "bold", color: "#333" }}>Clicks:</span>{" "}
                <span style={{ color: "#28a745" }}>{item.clicks}</span>
              </div>
            </li>
          ))
        )}
      </ul>
    </div>
  );
}