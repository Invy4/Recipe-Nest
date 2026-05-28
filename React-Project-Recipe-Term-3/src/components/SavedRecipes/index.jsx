import { Link } from "react-router";
import { useContext } from "react";
import Header from "../Header";
import RecipeCard from "../RecipeCard";
import SavedRecipesContext from "../../context/SavedRecipesContext";
import "./index.css";

const SavedRecipes = () => {
  const savedRecipesContext = useContext(SavedRecipesContext);
  const { savedRecipes, savedRecipesCount } = savedRecipesContext;

  return (
    <>
      <Header />
      <main className="saved-page">
        <div className="saved-heading-row">
          <div>
            <h1>Saved Recipes</h1>
            <p>{savedRecipesCount} recipes saved</p>
          </div>
          <Link to="/" className="browse-link">
            Browse All
          </Link>
        </div>
        {savedRecipes.length > 0 ? (
          <ul className="recipes-list">
            {savedRecipes.map((eachRecipe) => (
              <RecipeCard key={eachRecipe.id} recipeDetails={eachRecipe} />
            ))}
          </ul>
        ) : (
          <div className="empty-saved-view">
            <img
              src="https://images.unsplash.com/photo-1495195134817-aeb325a55b65?auto=format&fit=crop&w=900&q=80"
              alt="empty recipe table"
              className="empty-saved-image"
            />
            <h2>No saved recipes yet</h2>
            <p>Save recipes from the home page and they will appear here.</p>
          </div>
        )}
      </main>
    </>
  );
};

export default SavedRecipes;
