"use client";
import { useState, useEffect } from "react";
import { ref, push, onValue, remove } from "firebase/database";
import { db } from "@/lib/firebase";

export default function AdminPanel() {
  const [name, setName] = useState("");
  const [role, setRole] = useState("");
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [history, setHistory] = useState<any[]>([]);

  // 1. Fetch History in Realtime
  useEffect(() => {
    const dbRef = ref(db, "teamMembers");
    const unsubscribe = onValue(dbRef, (snapshot) => {
      if (snapshot.exists()) {
        const data = snapshot.val();
        const membersList = Object.keys(data).map((key) => ({
          id: key,
          ...data[key],
        }));
        // Sort by newest first
        membersList.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
        setHistory(membersList);
      } else {
        setHistory([]);
      }
    });

    return () => unsubscribe(); // Cleanup listener on unmount
  }, []);

  // Handle Image Selection & Preview
  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImageFile(file);
      setPreviewUrl(URL.createObjectURL(file)); // Generate preview URL
    } else {
      setImageFile(null);
      setPreviewUrl(null);
    }
  };

  // 2. Upload Data
  const handleUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !role || !imageFile) {
      setMessage("Please fill all fields and select an image.");
      return;
    }

    setLoading(true);
    setMessage("");

    try {
      // Upload Image to ImgBB
      const formData = new FormData();
      formData.append("image", imageFile);

      const imgbbRes = await fetch(
        `https://api.imgbb.com/1/upload?key=${process.env.NEXT_PUBLIC_IMGBB_API_KEY}`,
        {
          method: "POST",
          body: formData,
        }
      );
      
      const imgbbData = await imgbbRes.json();
      
      if (!imgbbData.success) {
        throw new Error("Image upload failed");
      }

      const imageUrl = imgbbData.data.url;

      // Save Data to Firebase Realtime Database
      await push(ref(db, "teamMembers"), {
        name,
        role,
        img: imageUrl,
        createdAt: new Date().toISOString(),
      });

      setMessage("Team member added successfully!");
      
      // Reset Form
      setName("");
      setRole("");
      setImageFile(null);
      setPreviewUrl(null);
      (document.getElementById("fileInput") as HTMLInputElement).value = "";
      
    } catch (error) {
      console.error(error);
      setMessage("Error uploading data. Try again.");
    } finally {
      setLoading(false);
      // Remove success message after 3 seconds
      setTimeout(() => setMessage(""), 3000);
    }
  };

  // 3. Delete Data
  const handleDelete = async (id: string) => {
    const confirmDelete = window.confirm("Are you sure you want to delete this team member?");
    if (!confirmDelete) return;

    try {
      await remove(ref(db, `teamMembers/${id}`));
      // No need to manually update state, onValue will detect the change and update the UI
    } catch (error) {
      console.error("Error deleting member:", error);
      alert("Failed to delete member.");
    }
  };

  return (
    <div style={{ minHeight: "100vh", backgroundColor: "#050505", color: "#fff", padding: "50px", display: "flex", flexDirection: "column", alignItems: "center" }}>
      
      {/* ── UPLOAD FORM SECTION ── */}
      <div style={{ maxWidth: "600px", width: "100%", background: "#111", padding: "40px", borderRadius: "16px", border: "1px solid rgba(255,255,255,0.1)", marginBottom: "40px" }}>
        <h2 style={{ fontSize: "28px", marginBottom: "24px" }}>Add Team Member</h2>
        
        {message && <p style={{ color: message.includes("success") ? "#4ade80" : "#f87171", marginBottom: "16px", padding: "10px", background: "rgba(255,255,255,0.05)", borderRadius: "8px" }}>{message}</p>}

        <form onSubmit={handleUpload} style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div>
            <label style={{ display: "block", marginBottom: "8px", fontSize: "14px", color: "rgba(255,255,255,0.7)" }}>Name / Title</label>
            <input 
              type="text" 
              value={name} 
              onChange={(e) => setName(e.target.value)} 
              style={{ width: "100%", padding: "12px", borderRadius: "8px", background: "#000", border: "1px solid rgba(255,255,255,0.2)", color: "#fff" }} 
              placeholder="e.g. Lindsay Rust Perper"
            />
          </div>

          <div>
            <label style={{ display: "block", marginBottom: "8px", fontSize: "14px", color: "rgba(255,255,255,0.7)" }}>Role / Description</label>
            <textarea 
              value={role} 
              onChange={(e) => setRole(e.target.value)} 
              style={{ width: "100%", padding: "12px", borderRadius: "8px", background: "#000", border: "1px solid rgba(255,255,255,0.2)", color: "#fff", minHeight: "80px" }} 
              placeholder="e.g. FOUNDER/CEO OF TRENDO..."
            />
          </div>

          <div>
            <label style={{ display: "block", marginBottom: "8px", fontSize: "14px", color: "rgba(255,255,255,0.7)" }}>Profile Image</label>
            <input 
              id="fileInput"
              type="file" 
              accept="image/*"
              onChange={handleImageChange} 
              style={{ color: "#fff", marginBottom: "10px" }}
            />
            {/* Image Preview */}
            {previewUrl && (
              <div style={{ marginTop: "10px" }}>
                <p style={{ fontSize: "12px", color: "rgba(255,255,255,0.5)", marginBottom: "4px" }}>Image Preview:</p>
                <img src={previewUrl} alt="Preview" style={{ width: "100px", height: "100px", objectFit: "cover", borderRadius: "8px", border: "1px solid rgba(255,255,255,0.2)" }} />
              </div>
            )}
          </div>

          <button 
            type="submit" 
            disabled={loading}
            style={{ marginTop: "10px", padding: "14px", borderRadius: "8px", background: loading ? "#333" : "#fff", color: loading ? "#aaa" : "#000", fontWeight: "bold", border: "none", cursor: loading ? "not-allowed" : "pointer" }}
          >
            {loading ? "Uploading..." : "Upload & Save"}
          </button>
        </form>
      </div>

      {/* ── UPLOAD HISTORY SECTION ── */}
      <div style={{ maxWidth: "600px", width: "100%", background: "#111", padding: "40px", borderRadius: "16px", border: "1px solid rgba(255,255,255,0.1)" }}>
        <h2 style={{ fontSize: "24px", marginBottom: "24px", borderBottom: "1px solid rgba(255,255,255,0.1)", paddingBottom: "10px" }}>Upload History</h2>
        
        {history.length === 0 ? (
          <p style={{ color: "rgba(255,255,255,0.5)", textAlign: "center", padding: "20px 0" }}>No team members uploaded yet.</p>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            {history.map((member) => (
              <div key={member.id} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", background: "#000", padding: "16px", borderRadius: "12px", border: "1px solid rgba(255,255,255,0.05)" }}>
                
                {/* Info Container */}
                <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
                  <img src={member.img} alt={member.name} style={{ width: "50px", height: "50px", borderRadius: "50%", objectFit: "cover" }} />
                  <div>
                    <h4 style={{ margin: 0, fontSize: "16px", fontWeight: 500 }}>{member.name}</h4>
                    <p style={{ margin: 0, fontSize: "12px", color: "rgba(255,255,255,0.5)" }}>
                      {member.role.length > 30 ? member.role.substring(0, 30) + "..." : member.role}
                    </p>
                  </div>
                </div>

                {/* Delete Button */}
                <button 
                  onClick={() => handleDelete(member.id)}
                  style={{ background: "#ef4444", color: "#fff", border: "none", padding: "8px 16px", borderRadius: "6px", cursor: "pointer", fontSize: "12px", fontWeight: "bold", transition: "background 0.2s" }}
                  onMouseOver={(e) => e.currentTarget.style.background = "#dc2626"}
                  onMouseOut={(e) => e.currentTarget.style.background = "#ef4444"}
                >
                  Delete
                </button>

              </div>
            ))}
          </div>
        )}
      </div>

    </div>
  );
}