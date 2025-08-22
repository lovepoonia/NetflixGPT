import { useState } from "react";
import Header from "./Header";
import { BG_IMAGE } from "../utils/constant";

const Login = () => {
  const [isSignUp, setIsSignUp] = useState(false);
  const toggleSignUp = () => {
    setIsSignUp(!isSignUp);
  };
  return (
    <div>
      <Header />
      <div className="absolute">
        <img src={BG_IMAGE} alt="IMG" />
      </div>
      <form className="w-3/12  absolute my-36 mx-auto right-0 left-0 p-12 bg-black text-white rounded-2xl opacity-80">
        <h1 className="text-3xl font-bold py-4">
          {isSignUp ? "Sign Up" : "Sign In"}
        </h1>
        {isSignUp && (
          <input
            type="text"
            placeholder="Full Name"
            className="p-2 my-2 border border-2-white w-full bg-gray-700"
          />
        )}
        <input
          type="email"
          placeholder="Email"
          className="p-2 my-2 border border-2-white w-full bg-gray-700"
        />
        <input
          type="password"
          placeholder="Password"
          className="p-2 my-2  border border-2-white w-full bg-gray-700"
        />
        <button className="bg-red-600 text-white p-2 my-2 w-full">
          {isSignUp ? "Sign Up" : "Sign In"}
        </button>
        <p className="text-gray-400 p-4">
          {isSignUp ? "Already have an account? " : "New to Netflix? "}
          <span
            className="text-white cursor-pointer hover:underline"
            onClick={toggleSignUp}
          >
            {isSignUp ? "Sign In" : "Sign Up"} now.
          </span>
        </p>
      </form>
    </div>
  );
};

export default Login;
