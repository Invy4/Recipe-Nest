import { Link, Navigate, useParams } from "react-router";
import { useContext } from "react";
import { BsBookmark, BsBookmarkFill } from "react-icons/bs";
import { LuClock3 } from "react-icons/lu";
import Header from "../Header";
import SavedRecipesContext from "../../context/SavedRecipesContext";
import "./index.css";

const RecipeDetails = () => {
  const { id } = useParams();

  const savedRecipesContext = useContext(SavedRecipesContext);
  const { recipesList, savedRecipeIds, toggleSavedRecipe } =
    savedRecipesContext;

  const recipeDetails = recipesList.find((eachRecipe) => eachRecipe.id === id);

  const {
    title,
    category,
    imageUrl,
    time,
    funFact,
    description,
    ingredients,
    directions,
  } = recipeDetails;
  const isSaved = savedRecipeIds.includes(id);

  const onClickSave = () => {
    toggleSavedRecipe(id);
  };

  if (recipeDetails === undefined) {
    return <Navigate to="/not-found" replace />;
  }

  return (
    <>
      <Header />
      <main className="details-page">
        <Link to="/" className="back-link">
          Back to recipes
        </Link>
        <section className="details-hero">
          <img src={imageUrl} alt={title} className="details-image" />
          <div className="details-content">
            <p className="details-category">{category}</p>
            <h1 className="details-title">{title}</h1>
            <p className="details-description">{description}</p>
            <div className="details-meta">
              <span className="time-pill">
                <LuClock3 />
                {time}
              </span>
              <button
                type="button"
                className="details-save-button"
                onClick={onClickSave}
              >
                {isSaved ? <BsBookmarkFill /> : <BsBookmark />}
                <span>{isSaved ? "Saved" : "Save"}</span>
              </button>
            </div>
          </div>
        </section>
        <section className="recipe-info-grid">
          <div className="info-panel">
            <h2>Ingredients</h2>
            <ul className="info-list">
              {ingredients.map((eachIngredient) => (
                <li key={eachIngredient}>{eachIngredient}</li>
              ))}
            </ul>
          </div>
          <div className="info-panel">
            <h2>Directions</h2>
            <ol className="directions-list">
              {directions.map((eachDirection) => (
                <li key={eachDirection}>{eachDirection}</li>
              ))}
            </ol>
          </div>
          <div className="info-panel fun-fact-panel">
            <h2>Fun Fact</h2>
            <p>{funFact}</p>
          </div>
        </section>
      </main>
    </>
  );
};

export default RecipeDetails;
