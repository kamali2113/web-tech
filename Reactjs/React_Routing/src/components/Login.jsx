import React from "react";
import toast from "react-hot-toast";

const Login = () => {
  const handleSubmit = (e) => {
    e.preventDefault();

    setTimeout(() => {
      toast.success("Redirecting to the Home Page........");
    }, 800);
  };
  return (
    <div>
      <h1>Login Component</h1>
      <form onSubmit={handleSubmit}>
        <button>Login</button>
      </form>
    </div>
  );
};

export default Login;
