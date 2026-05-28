import "./index.css";

const CategoryTabsItem = (props) => {
  const { category, activeCategory, updateActiveCategory } = props;

  const activeClassName = activeCategory === category ? "active-tab" : "";
  const onClickCategory = () => {
    updateActiveCategory(category);
  };

  return (
    <li key={category}>
      <button
        type="button"
        className={`tab-button ${activeClassName}`}
        onClick={onClickCategory}
      >
        {category}
      </button>
    </li>
  );
};

export default CategoryTabsItem;
