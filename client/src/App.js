import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [recipes, setRecipes] = useState([]);
  const [title, setTitle] = useState("");
  const [ingredients, setIngredients] = useState("");
  const [instructions, setInstructions] = useState("");
  const [image, setImage] = useState("");
  const [search, setSearch] = useState("");
  const [editId, setEditId] = useState(null);

  // ✅ Backend URL
  const API_URL = "https://recipebox-server.onrender.com";

  // fetch recipes
  const getRecipes = async () => {
    const res = await fetch(`${API_URL}/recipes`);
    const data = await res.json();
    setRecipes(data);
  };

  useEffect(() => {
    getRecipes();
  }, []);

  // add or update recipe
  const addRecipe = async () => {
    if (editId) {
      // update
      await fetch(`${API_URL}/update/${editId}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title,
          ingredients,
          instructions,
          image,
        }),
      });

      setEditId(null);
    } else {
      // add
      await fetch(`${API_URL}/add`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title,
          ingredients,
          instructions,
          image,
        }),
      });
    }

    getRecipes();

    setTitle("");
    setIngredients("");
    setInstructions("");
    setImage("");
  };

  // delete recipe
  const deleteRecipe = async (id) => {
    await fetch(`${API_URL}/delete/${id}`, {
      method: "DELETE",
    });

    getRecipes();
  };

  return (
    <div className="container">
      <h1>🍲 RecipeBox</h1>

      <input
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <br /><br />

      <input
        placeholder="Ingredients"
        value={ingredients}
        onChange={(e) => setIngredients(e.target.value)}
      />

      <br /><br />

      <input
        placeholder="Instructions"
        value={instructions}
        onChange={(e) => setInstructions(e.target.value)}
      />

      <br /><br />

      <input
        placeholder="Image URL"
        value={image}
        onChange={(e) => setImage(e.target.value)}
      />

      <br /><br />

      <button onClick={addRecipe}>
        {editId ? "Update Recipe" : "Add Recipe"}
      </button>

      <hr />

      {/* Search box */}
      <input
        placeholder="Search recipe..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <br /><br />

      {recipes
        .filter((recipe) =>
          recipe.title.toLowerCase().includes(search.toLowerCase())
        )
        .map((recipe) => (
          <div
            key={recipe._id}
            className="recipe-card"
          >
            <img
              src={recipe.image}
              alt=""
              width="100%"
              height="200"
            />

            <h2>{recipe.title}</h2>
            <p>{recipe.ingredients}</p>
            <p>{recipe.instructions}</p>

            <button onClick={() => deleteRecipe(recipe._id)}>
              Delete
            </button>

            <button
              onClick={() => {
                setEditId(recipe._id);
                setTitle(recipe.title);
                setIngredients(recipe.ingredients);
                setInstructions(recipe.instructions);
                setImage(recipe.image);
              }}
              style={{ marginLeft: "10px" }}
            >
              Edit
            </button>
          </div>
        ))}
    </div>
  );
}

export default App;