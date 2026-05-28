import React from "react";

const SavedRecipesContext = React.createContext({
  recipesList: [],
  savedRecipeIds: [],
  savedRecipes: [],
  savedRecipesCount: 0,
  toggleSavedRecipe: () => {},
});

export default SavedRecipesContext;
