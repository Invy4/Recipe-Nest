import { Link } from "react-router";
import { useContext } from "react";
import { BsBookmark, BsBookmarkFill } from "react-icons/bs";
import { LuClock3 } from "react-icons/lu";
import SavedRecipesContext from "../../context/SavedRecipesContext";
import "./index.css";

const RecipeCard = (props) => {
  const { recipeDetails } = props;
  const { id, title, category, imageUrl, time, description } = recipeDetails;

  const savedRecipesContext = useContext(SavedRecipesContext);
  const { savedRecipeIds, toggleSavedRecipe } = savedRecipesContext;

  const isSaved = savedRecipeIds.includes(id);
  const onClickSave = () => {
    toggleSavedRecipe(id);
  };

  return (
    <li className="recipe-card">
      <Link to={`/recipes/${id}`} className="recipe-link">
        <img src={imageUrl} alt={title} className="recipe-image" />
        <div className="recipe-content">
          <p className="category-label">{category}</p>
          <h1 className="recipe-title">{title}</h1>
          <p className="recipe-description">{description}</p>
          <div className="time-row">
            <LuClock3 />
            <span>{time}</span>
          </div>
        </div>
      </Link>
      <button
        type="button"
        className="save-button"
        onClick={onClickSave}
        aria-label={isSaved ? "Remove saved recipe" : "Save recipe"}
      >
        {isSaved ? <BsBookmarkFill /> : <BsBookmark />}
      </button>
    </li>
  );
};

export default RecipeCard;
