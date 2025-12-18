function RecipeCard({ recipe }) {
  return (
    <div className="card">
      <img src={recipe.image} alt={recipe.title} />
      <h3>{recipe.title}</h3>
      <p>مكونات ناقصة: {recipe.missedIngredientCount}</p>
    </div>
  );
}

export default RecipeCard;
