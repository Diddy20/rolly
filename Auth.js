import { auth } from "./firebase";
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from "firebase/auth";
import { useState } from "react";

export default function Auth({ setUser }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const signup = async () => {
    const userCred = await createUserWithEmailAndPassword(auth, email, password);
    setUser(userCred.user);
  };

  const login = async () => {
    const userCred = await signInWithEmailAndPassword(auth, email, password);
    setUser(userCred.user);
  };

  return (
    <div style={{padding:20}}>
      <h2>ROLly Login</h2>

      <input placeholder="Email" onChange={(e)=>setEmail(e.target.value)} /><br/>
      <input type="password" placeholder="Password" onChange={(e)=>setPassword(e.target.value)} /><br/>

      <button onClick={login}>Login</button>
      <button onClick={signup}>Sign Up</button>
    </div>
  );
}