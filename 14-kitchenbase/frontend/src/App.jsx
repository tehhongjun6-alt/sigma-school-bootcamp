import { useEffect, useState } from "react";
import "./App.css";

const API = {
  recipes: "https://kitchenbas-api-production.up.railway.app/recipes",
  createRecipe: "https://kitchenbas-api-production.up.railway.app/recipes",

  users: "https://kitchenbas-api-production.up.railway.app/users",
  createUser: "https://kitchenbas-api-production.up.railway.app/users",

  categories: "https://kitchenbas-api-production.up.railway.app/categories",
};
function Categories() {
  const [categories, setCategories] = useState([]);

  // Load categories from the API
  useEffect(() => {
    fetch(API.categories)
      .then((response) => response.json())
      .then((data) => setCategories(data));
  }, []);

  return (
    <section className="categories-section">

      <div className="category-list">
        {categories.map((category) => (
          <div className="category-item" key={category.id}>
            {category.name}
          </div>
        ))}
      </div>
    </section>
  );
}

function Recipes() {
  const [recipes, setRecipes] = useState([]);
  const [users, setUsers] = useState([]);
  const [categories, setCategories] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);


  const recipesPerPage = 3;

  // Load recipes, users and categories from the API
  useEffect(() => {
    fetch(API.recipes)
      .then((response) => response.json())
      .then((data) => setRecipes(data));

    fetch(API.users)
      .then((response) => response.json())
      .then((data) => setUsers(data));

    fetch(API.categories)
      .then((response) => response.json())
      .then((data) => setCategories(data));
  }, []);


  // Calculate which recipes belong to the current page
  const lastRecipeIndex = currentPage * recipesPerPage;
  const firstRecipeIndex = lastRecipeIndex - recipesPerPage;

  const currentRecipes = recipes.slice(
    firstRecipeIndex,
    lastRecipeIndex
  );

  const totalPages = Math.ceil(recipes.length / recipesPerPage);

  return (
    <section className="recipes-section">
      <h2>Recipes</h2>

      <div className="recipe-grid">
        {currentRecipes.map((recipe) => {

          const recipeAuthor = users.find(
            (user) => user.id === Number(recipe.author)
          );

          const recipeCategory = categories.find(
            (category) => category.id === Number(recipe.category)
          );

          return (
            <article className="recipe-card" key={recipe.id}>
              <h3>{recipe.name}</h3>

              <p className="recipe-information">
                Author: {recipeAuthor?.username || recipe.author}
                {" | "}
                Category: {recipeCategory?.name || recipe.category}
              </p>

              <h4>Ingredients</h4>
              <p>{recipe.ingredients}</p>

              <h4>Instructions</h4>
              <p>{recipe.instructions}</p>
            </article>
          );
        })}
      </div>

      <div className="pagination">
        {Array.from({ length: totalPages }, (_, index) => (
          <button
            key={index + 1}
            className={currentPage === index + 1 ? "active-page" : ""}
            onClick={() => setCurrentPage(index + 1)}
          >
            {index + 1}
          </button>
        ))}
      </div>
    </section>
  );
}

function AddRecipe() {
  const [name, setName] = useState("");
  const [ingredients, setIngredients] = useState("");
  const [instructions, setInstructions] = useState("");
  const [author, setAuthor] = useState("");
  const [category, setCategory] = useState("");
  const [categories, setCategories] = useState([]);
  const [users, setUsers] = useState([]);

  // Load authors and categories for the form
  useEffect(() => {
    fetch(API.categories)
      .then((response) => response.json())
      .then((data) => setCategories(data));

    fetch(API.users)
      .then((response) => response.json())
      .then((data) => setUsers(data));
  }, []);

  // Create a new recipe
  async function handleSubmit(event) {
    event.preventDefault();

    const response = await fetch(API.createRecipe, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name,
        ingredients,
        author,
        category,
        instructions,
      }),
    });

    // Show a success message only when the recipe is added successfully
    if (response.ok) {
      setName("");
      setIngredients("");
      setInstructions("");
      setAuthor("");
      setCategory("");

      alert("Recipe added!");
    } else {
      alert("Unable to add recipe.");
    }
  }

  return (
    <section className="add-recipe-card">
      <h2>Add Recipe</h2>

      <form className="recipe-form" onSubmit={handleSubmit}>
        <div className="recipe-form-top">
          <input
            type="text"
            placeholder="Recipe name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            required
          />

          <select
            value={author}
            onChange={(event) => setAuthor(event.target.value)}
            required
          >
            <option value="">Select user</option>

            {users.map((user) => (
              <option key={user.id} value={user.id}>
                {user.username}
              </option>
            ))}
          </select>

          <select
            value={category}
            onChange={(event) => setCategory(event.target.value)}
            required
          >
            <option value="">Select category</option>

            {categories.map((categoryItem) => (
              <option key={categoryItem.id} value={categoryItem.id}>
                {categoryItem.name}
              </option>
            ))}
          </select>
        </div>

        <textarea
          placeholder="Enter ingredients"
          value={ingredients}
          onChange={(event) => setIngredients(event.target.value)}
          required
        />

        <textarea
          placeholder="Enter instructions"
          value={instructions}
          onChange={(event) => setInstructions(event.target.value)}
          required
        />

        <button type="submit">Add Recipe</button>
      </form>
    </section>
  );
}

function Users() {
  const [users, setUsers] = useState([]);

  // Load all users from the API
  useEffect(() => {
    fetch(API.users)
      .then((response) => response.json())
      .then((data) => setUsers(data));
  }, []);

  return (
    <section className="user-list-card">
      <h2>User List</h2>

      <div className="user-list">
        {users.map((user) => (
          <div className="user-item" key={user.id}>
            <strong>{user.username}</strong>
            <p>{user.email}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function AddUser() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");

  // Create a new user
  async function handleSubmit(event) {
    event.preventDefault();

    const response = await fetch(API.createUser, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        username,
        email,
      }),
    });

    // Show a success message only when the user is added successfully
    if (response.ok) {
      setUsername("");
      setEmail("");

      alert("User added!");
    } else {
      alert("Unable to add user.");
    }
  }

  return (
    <section className="add-user-card">
      <h2>Add User</h2>

      <form className="user-form" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(event) => setUsername(event.target.value)}
          required
        />

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          required
        />

        <button type="submit">Add User</button>
      </form>
    </section>
  );
}

function App() {
  return (
    <main>
      <header className="hero">
        <img
          className="logo"
          src="/logo.png"
          alt="Chef Lumi logo"
        />

        <h1>Chef Lumi</h1>

      </header>

      <Categories />

      <Recipes />

      <section className="control-section">


        <div className="control-layout">
          <AddRecipe />

          <div className="user-column">
            <AddUser />
            <Users />
          </div>
        </div>
      </section>
    </main>
  );
}

export default App;
