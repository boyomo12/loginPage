import React, { useEffect, useState } from "react";

function Login({ setToken }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(false)

  const envoyer = async (e) => {
    e.preventDefault();
    setLoading(true)
    const response = await fetch("http://localhost:5000/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
        
      },
      body: JSON.stringify({ email, password })
    });

    const data = await response.json();
    setLoading(false)
    if (data["token"] != "unauthorized") {
      localStorage.setItem("token", data.token);
      setToken(data.token);
      setError(false);
    } else {
      setError(true);
    }

    setEmail("");
    setPassword("");
  };
  
  return (
    <div>
      {loading? <p>Chargement</p>:
      <form onSubmit={envoyer}>
        <input
          type="email"
          placeholder="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="mot de passe"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button type="submit">Connexion</button>
      </form>
}

      
      {error && <p style={{ color: "red" }}>mot de passe invalide</p>}
    </div>
  );
}

export default Login;

