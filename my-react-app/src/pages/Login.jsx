import React, { useState } from "react";
import Button from "../components/Button.jsx";
import Input from "../components/Input.jsx";
import { useNavigate } from "react-router";

const Login = () => {
  const [userName, setUserName] = useState();
  const [password, setPassword] = useState();
  const navigate = useNavigate()
 
  const useLogin = () => {
    if(userName === "Balogun" && password === "123456"){
        navigate("/dashboard")
    }
    navigate("/")
  };
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
      <h1>Login</h1>
      <Input
        type="text"
        placeholder="UserName"
        value={userName}
        onChange={(e) => setUserName(e.target.value)}
      />

      <Input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <Button text="Login" color="green" bgColor="black" onClick={() => {navigate("/dashboard")}} />
    </div>
  );
};

export default Login;
