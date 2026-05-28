import { Link, useNavigate } from "react-router";
import { useContext } from "react";
import Cookies from "js-cookie";
import { GiCookingPot } from "react-icons/gi";
import { BsBookmarkHeart } from "react-icons/bs";
import { FiLogOut } from "react-icons/fi";
import SavedRecipesContext from "../../context/SavedRecipesContext";
import "./index.css";

const Header = () => {
  const navigate = useNavigate();
  const userName = Cookies.get("recipe_user");

  const onClickLogout = () => {
    Cookies.remove("recipe_jwt_token");
    Cookies.remove("recipe_user");
    navigate("/login", { replace: true });
  };

  const savedRecipesContext = useContext(SavedRecipesContext);
  const { savedRecipesCount } = savedRecipesContext;

  return (
    <nav className="nav-header">
      <Link to="/" className="logo-link">
        <GiCookingPot className="nav-logo-icon" />
        <span className="nav-logo-text">Recipe Nest</span>
      </Link>
      <div className="nav-actions">
        <span className="user-chip">{userName}</span>
        <Link to="/saved" className="saved-link">
          <BsBookmarkHeart />
          <span>Saved</span>
          <span className="saved-count">{savedRecipesCount}</span>
        </Link>
        <button type="button" className="logout-button" onClick={onClickLogout}>
          <FiLogOut />
          <span>Logout</span>
        </button>
      </div>
    </nav>
  );
};

export default Header;
