import React from "react";
import Header from "./Header";
import { BG_IMAGE } from "../utils/constant";

const Login = () => {
  return (
    <div>
      <Header />
      <div>
        <img src={BG_IMAGE} alt="IMG" />
      </div>
      <form>
        <input type="email" placeholder="Email" className="p-2 m-2" />
        <input type="password" placeholder="Password" className="p-2 m-2" />
        <button type="submit" className="bg-red-600 text-white p-2 m-2">
          Login
        </button>
      </form>
    </div>
  );
};

export default Login;
