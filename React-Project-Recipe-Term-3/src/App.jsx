import { BrowserRouter, Route, Routes } from "react-router";
import { useEffect, useState } from "react";
import Cookies from "js-cookie";
import LoginForm from "./components/LoginForm";
import Home from "./components/Home";
import RecipeDetails from "./components/RecipeDetails";
import SavedRecipes from "./components/SavedRecipes";
import NotFound from "./components/NotFound";
import ProtectedRoute from "./components/ProtectedRoute";
import SavedRecipesContext from "./context/SavedRecipesContext";
import recipesList from "./data/recipes";
import "./App.css";

const getSavedRecipesFromStorage = () => {
  const savedIds = JSON.parse(localStorage.getItem("saved_recipe_ids"));
  return savedIds !== null ? savedIds : [];
};

const App = () => {
  const [savedRecipeIds, setSavedRecipeIds] = useState(
    getSavedRecipesFromStorage(),
  );

  useEffect(() => {
    localStorage.setItem("saved_recipe_ids", JSON.stringify(savedRecipeIds));
  }, [savedRecipeIds]);

  const toggleSavedRecipe = (id) => {
    setSavedRecipeIds((prevSavedRecipeIds) => {
      const isAlreadySaved = prevSavedRecipeIds.includes(id);
      if (isAlreadySaved) {
        return prevSavedRecipeIds.filter((eachId) => eachId !== id);
      }
      return [...prevSavedRecipeIds, id];
    });
  };

  const savedRecipes = recipesList.filter((eachRecipe) =>
    savedRecipeIds.includes(eachRecipe.id),
  );

  const contextValue = {
    recipesList,
    savedRecipeIds,
    savedRecipes,
    savedRecipesCount: savedRecipeIds.length,
    toggleSavedRecipe,
  };

  return (
    <SavedRecipesContext.Provider value={contextValue}>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<LoginForm />} />
          <Route
            path="/"
            element={
              <ProtectedRoute>
                <Home />
              </ProtectedRoute>
            }
          />
          <Route
            path="/recipes/:id"
            element={
              <ProtectedRoute>
                <RecipeDetails />
              </ProtectedRoute>
            }
          />
          <Route
            path="/saved"
            element={
              <ProtectedRoute>
                <SavedRecipes />
              </ProtectedRoute>
            }
          />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </SavedRecipesContext.Provider>
  );
};

export default App;
