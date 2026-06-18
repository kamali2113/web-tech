import React from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

const Register = () => {
  let navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    toast.success("Redirecting to the Login page....");

    setTimeout(() => {
      navigate("/login");
    }, 800);
  };
  return (
    <div>
      <h1>Register Component</h1>
      <form onSubmit={handleSubmit}>
        <button className="border">Register</button>
      </form>
    </div>
  );
};

export default Register;
