import { useState } from "react";
import axios from "axios";

function SearchBar({ setRecipes }) {
  const [ingredients, setIngredients] = useState("");

  const searchRecipes = async () => {
    const res = await axios.get(
      `https://api.spoonacular.com/recipes/findByIngredients`,
      {
        params: {
          ingredients,
          number: 6,
          apiKey: "YOUR_API_KEY"
        }
      }
    );
    setRecipes(res.data);
  };

  return (
    <div>
      <input
        type="text"
        placeholder="بيض، طماطم، جبن..."
        value={ingredients}
        onChange={e => setIngredients(e.target.value)}
      />
      <button onClick={searchRecipes}>بحث</button>
    </div>
  );
}

export default SearchBar;
