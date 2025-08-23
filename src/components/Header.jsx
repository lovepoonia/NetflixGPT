import { LOGO_IMG, SIGN_OUT_IMG } from "../utils/constant";
import { signOut } from "firebase/auth";
import { auth } from "../utils/firebase";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";

const Header = () => {
  const user = useSelector((store) => store.user);
  console.log(user?.displayName);
  const navigate = useNavigate();
  const handleSignOut = () => {
    signOut(auth)
      .then(() => {
        navigate("/");
      })
      .catch((error) => {
        navigate("/error");
      });
  };
  return (
    <div className="absolute px-8 py-2 bg-gradient-to-b from-black z-10 flex justify-between w-full">
      <img src={LOGO_IMG} alt="Netflix Logo" className="w-44" />
      {user && (
        <div className="flex items-center p-2">
          <img src={SIGN_OUT_IMG} alt="Sign Out" className="w-12 h-12" />
          <button
            className="text-white m-2 hover:underline"
            onClick={handleSignOut}
            title={`Sign out of ${user.displayName}`}
          >
            (Sign Out)
          </button>
        </div>
      )}
    </div>
  );
};

export default Header;
