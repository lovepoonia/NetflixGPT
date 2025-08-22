import { LOGO_IMG } from "../utils/constant";

const Header = () => {
  return (
    <div className="absolute px-8 py-2 bg-gradient-to-b from-black">
      <img src={LOGO_IMG} alt="Netflix Logo" className="w-44" />
    </div>
  );
};

export default Header;
