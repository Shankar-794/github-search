import React, { useState } from 'react';
import './App.css';

function App() {
  const [username, setUsername] = useState(''); // Input value
  const [userData, setUserData] = useState(null); // API Result
  const [loading, setLoading] = useState(false); // Loading status
  const [error, setError] = useState(null); // Error message

  // The Service Logic
  const fetchGitHubUser = async (e) => {
    e.preventDefault(); // Stop form refresh
    setLoading(true);
    setError(null);
    setUserData(null);

    try {
      // 1. Making the Request
      const response = await fetch(`https://api.github.com/users/${username}`);
      
      // 2. Handling 404 (Not Found) logic manually
      if (!response.ok) {
        throw new Error("User not found");
      }

      // 3. Parsing JSON
      const data = await response.json();
      setUserData(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false); 
    }
  };

  return (
    <div className="container">
      <div className="search-card">
        <h2>GitHub Hunter</h2>
        
        <form onSubmit={fetchGitHubUser}>
          <input 
            type="text" 
            placeholder="Enter GitHub username..." 
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
          <button type="submit">Search</button>
        </form>

        {/* LOGIC: Conditional Rendering */}
        
        {loading && <p className="status">Scanning GitHub Database...</p>}
        
        {error && <p className="error">❌ {error}</p>}

        {userData && (
          <div className="profile-card">
            <p>Joined: {new Date(userData.created_at).toLocaleDateString()}</p>
            <img src={userData.avatar_url} alt="avatar" />
            <h3>{userData.name || userData.login}</h3>
            <p>{userData.bio || "No bio available"}</p>
            
            <div className="stats">
              <span>📚 {userData.public_repos} Repos</span>
              <span>👥 {userData.followers} Followers</span>
            </div>
            
            <a href={userData.html_url} target="_blank" rel="noreferrer">
              View Profile
            </a>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;