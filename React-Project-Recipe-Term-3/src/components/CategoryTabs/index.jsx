import "./index.css";

import CategoryTabsItem from "../CategoryTabsItem";

const CategoryTabs = (props) => {
  const { categoriesList, activeCategory, updateActiveCategory } = props;

  return (
    <ul className="tabs-list">
      {categoriesList.map((category) => (
        <CategoryTabsItem
          key={category}
          category={category}
          activeCategory={activeCategory}
          updateActiveCategory={updateActiveCategory}
        />
      ))}
    </ul>
  );
};

export default CategoryTabs;
