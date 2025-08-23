import { useRef, useState } from "react";
import Header from "./Header";
import { BG_IMAGE } from "../utils/constant";
import validateForm from "../utils/validate";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  updateProfile,
} from "firebase/auth";
import { auth } from "../utils/firebase";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { setUser } from "../store/userSlice";

const Login = () => {
  const dispatch = useDispatch();
  const [isSignUp, setIsSignUp] = useState(false);
  const [errorMessage, setErrorMessage] = useState(null);
  const navigate = useNavigate();

  const email = useRef(null);
  const password = useRef(null);
  const name = useRef(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isSignUp) {
      if (!name.current.value) {
        setErrorMessage("Name is required for Sign Up");
        return;
      }
    }
    const message = validateForm({
      email: email.current.value,
      password: password.current.value,
    });
    setErrorMessage(message);

    if (message) return;
    if (isSignUp) {
      createUserWithEmailAndPassword(
        auth,
        email.current.value,
        password.current.value
      )
        .then((userCredential) => {
          const user = userCredential.user;
          updateProfile(user, {
            displayName: name.current.value,
          })
            .then(() => {
              const { uid, email, displayName } = user;
              dispatch(
                setUser({
                  uid,
                  email,
                  displayName,
                })
              );
              navigate("/browse");
            })
            .catch((error) => {
              setErrorMessage(error.message);
            });
        })
        .catch((error) => {
          const errorCode = error.code;
          const errorMessage = error.message;
          setErrorMessage(errorCode + "-" + errorMessage);
        });
    } else {
      signInWithEmailAndPassword(
        auth,
        email.current.value,
        password.current.value
      )
        .then((userCredential) => {
          const user = userCredential.user;
          console.log(user);
          navigate("/browse");
        })
        .catch((error) => {
          const errorCode = error.code;
          const errorMessage = error.message;
          setErrorMessage(errorCode + "-" + errorMessage);
        });
    }
  };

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
            ref={name}
            placeholder="Full Name"
            className="p-2 my-2 border border-2-white w-full bg-gray-700"
          />
        )}
        <input
          type="email"
          ref={email}
          placeholder="Email"
          className="p-2 my-2 border border-2-white w-full bg-gray-700"
        />
        <input
          type="password"
          ref={password}
          placeholder="Password"
          className="p-2 my-2  border border-2-white w-full bg-gray-700"
        />
        {errorMessage && <div className="text-red-500">{errorMessage}</div>}
        <button
          className="bg-red-600 text-white p-2 my-2 w-full"
          onClick={handleSubmit}
        >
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
