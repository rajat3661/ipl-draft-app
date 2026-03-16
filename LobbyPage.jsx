import { useState, useEffect } from "react";
import { db } from "./firebase";
import { doc, onSnapshot, setDoc, getDoc } from "firebase/firestore";
import LoginPage from "./pages/LoginPage";
import LobbyPage from "./pages/LobbyPage";
import DraftRoom from "./pages/DraftRoom";
import Dashboard from "./pages/Dashboard";

const GAME_PASSWORD = "ipl2025";

export default function App() {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem("ipl_user");
    return saved ? JSON.parse(saved) : null;
  });
  const [gameState, setGameState] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsub = onSnapshot(doc(db, "game", "state"), (snap) => {
      if (snap.exists()) {
        setGameState(snap.data());
      } else {
        setGameState({ phase: "lobby", participants: [], draftOrder: [], currentPick: 0, picks: [], round: 1 });
      }
      setLoading(false);
    });
    return unsub;
  }, []);

  const handleLogin = (username) => {
    const u = { username, joinedAt: Date.now() };
    localStorage.setItem("ipl_user", JSON.stringify(u));
    setUser(u);
  };

  const handleLogout = () => {
    localStorage.removeItem("ipl_user");
    setUser(null);
  };

  if (loading) return (
    <div style={{ display:"flex", alignItems:"center", justifyContent:"center", height:"100vh", background:"#0a0a0f", color:"#f0a500", fontFamily:"'Bebas Neue', sans-serif", fontSize:"2rem", letterSpacing:"0.2em" }}>
      LOADING DRAFT ROOM...
    </div>
  );

  if (!user) return <LoginPage onLogin={handleLogin} />;

  if (gameState?.phase === "draft") {
    return <DraftRoom user={user} gameState={gameState} onLogout={handleLogout} />;
  }

  if (gameState?.phase === "season") {
    return <Dashboard user={user} gameState={gameState} onLogout={handleLogout} />;
  }

  return <LobbyPage user={user} gameState={gameState} onLogout={handleLogout} />;
}
