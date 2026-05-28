const recipesList = [
  {
    id: "breakfast-1",
    title: "Sunrise Oats Bowl",
    category: "Breakfast",
    imageUrl:
      "https://img.freepik.com/free-photo/porridge-breakfast-super-bowl-healthy-lifestyle_53876-124353.jpg?semt=ais_hybrid&w=740&q=80",
    time: "15 min",
    funFact:
      "Oats contain beta-glucan, a fiber that helps you feel full for longer.",
    description: "A bright fruit and oats bowl for a quick morning start.",
    ingredients: [
      "Rolled oats",
      "Milk",
      "Banana",
      "Blueberries",
      "Honey",
      "Almonds",
    ],
    directions: [
      "Cook oats with milk until soft.",
      "Slice banana and add it on top.",
      "Add blueberries, honey, and almonds before serving.",
    ],
  },
  {
    id: "breakfast-2",
    title: "Masala Veg Toast",
    category: "Breakfast",
    imageUrl:
      "https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=900&q=80",
    time: "20 min",
    funFact:
      "Toast became popular because it was an easy way to refresh day-old bread.",
    description: "Crunchy toast layered with spiced vegetables and cheese.",
    ingredients: [
      "Bread slices",
      "Onion",
      "Capsicum",
      "Tomato",
      "Cheese",
      "Chilli flakes",
    ],
    directions: [
      "Mix chopped vegetables with chilli flakes.",
      "Spread the mixture on bread and add cheese.",
      "Toast until the bread is crisp and cheese melts.",
    ],
  },
  {
    id: "lunch-1",
    title: "Garden Rice Bowl",
    category: "Lunch",
    imageUrl:
      "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=900&q=80",
    time: "30 min",
    funFact:
      "Rice is a daily food for more than half of the world's population.",
    description: "A colorful rice bowl with vegetables and a lemon dressing.",
    ingredients: [
      "Cooked rice",
      "Carrot",
      "Corn",
      "Cucumber",
      "Paneer",
      "Lemon juice",
    ],
    directions: [
      "Saute carrot, corn, and paneer for five minutes.",
      "Add cooked rice and mix gently.",
      "Top with cucumber and lemon juice.",
    ],
  },
  {
    id: "lunch-2",
    title: "Chickpea Wrap",
    category: "Lunch",
    imageUrl:
      "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?auto=format&fit=crop&w=900&q=80",
    time: "25 min",
    funFact:
      "Chickpeas have been grown for thousands of years in the Middle East.",
    description: "A soft wrap packed with chickpeas, salad, and yogurt sauce.",
    ingredients: [
      "Tortilla",
      "Boiled chickpeas",
      "Lettuce",
      "Tomato",
      "Yogurt",
      "Cumin",
    ],
    directions: [
      "Mash chickpeas lightly with cumin and salt.",
      "Spread yogurt sauce on the tortilla.",
      "Add chickpeas and vegetables, then roll tightly.",
    ],
  },
  {
    id: "dinner-1",
    title: "Creamy Tomato Pasta",
    category: "Dinner",
    imageUrl:
      "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?auto=format&fit=crop&w=900&q=80",
    time: "35 min",
    funFact:
      "There are hundreds of pasta shapes, each made for different sauces.",
    description: "Comforting pasta with tomato sauce, cream, and basil.",
    ingredients: [
      "Pasta",
      "Tomato puree",
      "Garlic",
      "Cream",
      "Basil",
      "Parmesan",
    ],
    directions: [
      "Boil pasta until just tender.",
      "Cook garlic and tomato puree into a sauce.",
      "Mix pasta with sauce, cream, basil, and cheese.",
    ],
  },
  {
    id: "dinner-2",
    title: "Paneer Veg Skillet",
    category: "Dinner",
    imageUrl:
      "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=900&q=80",
    time: "40 min",
    funFact:
      "Paneer does not melt like many cheeses, so it works well in hot dishes.",
    description: "Paneer cubes cooked with vegetables in a gentle spice mix.",
    ingredients: [
      "Paneer",
      "Bell peppers",
      "Onion",
      "Tomato",
      "Garam masala",
      "Coriander",
    ],
    directions: [
      "Saute onion, tomato, and spices.",
      "Add bell peppers and cook until tender.",
      "Add paneer cubes and finish with coriander.",
    ],
  },
  {
    id: "seafood-1",
    title: "Lemon Garlic Fish",
    category: "Seafood",
    imageUrl:
      "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=900&q=80",
    time: "25 min",
    funFact:
      "Fish cooks quickly because its muscle fibers are shorter than meat fibers.",
    description: "Simple pan-seared fish with lemon, garlic, and herbs.",
    ingredients: [
      "Fish fillet",
      "Lemon",
      "Garlic",
      "Butter",
      "Parsley",
      "Pepper",
    ],
    directions: [
      "Season fish with salt and pepper.",
      "Cook in butter with garlic on both sides.",
      "Finish with lemon juice and parsley.",
    ],
  },
  {
    id: "seafood-2",
    title: "Shrimp Coconut Curry",
    category: "Seafood",
    imageUrl:
      "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=900&q=80",
    time: "30 min",
    funFact: "Coconut milk adds creaminess without using dairy.",
    description: "A mild curry with shrimp, coconut milk, and warm spices.",
    ingredients: [
      "Shrimp",
      "Coconut milk",
      "Onion",
      "Curry powder",
      "Ginger",
      "Rice",
    ],
    directions: [
      "Cook onion, ginger, and curry powder.",
      "Add coconut milk and simmer.",
      "Add shrimp and cook until pink, then serve with rice.",
    ],
  },
  {
    id: "dessert-1",
    title: "Berry Yogurt Parfait",
    category: "Dessert",
    imageUrl:
      "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=900&q=80",
    time: "10 min",
    funFact: "Parfait means perfect in French.",
    description: "Layers of yogurt, berries, granola, and honey.",
    ingredients: ["Yogurt", "Strawberries", "Granola", "Honey", "Mint"],
    directions: [
      "Add yogurt to a glass.",
      "Layer berries and granola.",
      "Top with honey and mint.",
    ],
  },
];

export default recipesList;
