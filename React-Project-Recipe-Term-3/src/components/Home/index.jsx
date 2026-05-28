import { useEffect, useState, useContext } from "react";
import BeatLoader from "react-spinners/BeatLoader";
import Header from "../Header";
import RecipeCard from "../RecipeCard";
import CategoryTabs from "../CategoryTabs";
import SavedRecipesContext from "../../context/SavedRecipesContext";
import "./index.css";

const categoriesList = [
  "All",
  "Breakfast",
  "Lunch",
  "Dinner",
  "Seafood",
  "Dessert",
];

const Home = () => {
  const savedRecipesContext = useContext(SavedRecipesContext);
  const { recipesList } = savedRecipesContext;

  const [activeCategory, setActiveCategory] = useState("All");
  const [filteredByCategoryList, setFilteredByCategoryList] =
    useState(recipesList);
  const [searchInput, setSearchInput] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    document.title = "Recipe Nest";
    const timerId = setTimeout(() => {
      setIsLoading(false);
    }, 500);

    return () => {
      clearTimeout(timerId);
    };
  }, []);

  const onChangeSearchInput = (event) => {
    setSearchInput(event.target.value);
  };

  const updateActiveCategory = (category) => {
    const filteredByCategory =
      category === "All"
        ? recipesList
        : recipesList.filter((eachRecipe) => eachRecipe.category === category);

    setActiveCategory(category);
    setFilteredByCategoryList(filteredByCategory);
  };

  const renderLoader = () => (
    <div className="loader-container">
      <BeatLoader color="#0f766e" />
    </div>
  );

  const filteredRecipes = filteredByCategoryList.filter((eachRecipe) =>
    eachRecipe.title.toLowerCase().includes(searchInput.toLowerCase()),
  );

  return (
    <>
      <Header />
      <main className="home-page">
        <section className="home-hero">
          <div className="hero-copy">
            <h1>Cook something worth saving</h1>
            <p>
              Browse simple recipes, open details, and bookmark your favorites.
            </p>
          </div>
          <input
            type="search"
            className="search-input"
            value={searchInput}
            onChange={onChangeSearchInput}
            placeholder="Search recipes"
          />
        </section>
        <CategoryTabs
          categoriesList={categoriesList}
          activeCategory={activeCategory}
          updateActiveCategory={updateActiveCategory}
        />
        {isLoading ? (
          renderLoader()
        ) : (
          <ul className="recipes-list">
            {filteredRecipes.map((eachRecipe) => (
              <RecipeCard key={eachRecipe.id} recipeDetails={eachRecipe} />
            ))}
          </ul>
        )}
        {!isLoading && filteredRecipes.length === 0 && (
          <p className="empty-text">No recipes found.</p>
        )}
      </main>
    </>
  );
};

export default Home;
