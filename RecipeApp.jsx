import Recipelist from "./RecipeList";
import Recipeeditor from "./Recipeeditor";
import { useState } from "react";
import { StandardRecipes } from "./StandardRecipes";


export default function RecipeApp() {
  const [recipes, setRecipes] = useState(StandardRecipes);
  const [defaultRecipe, setDefaultRecipe] = useState({});
  

  const handleSaveRecipe = (newRecipe) => {
    const newId = recipes.map((r) => r.id).sort().at(-1)+1
    

    setRecipes((prev) => [...prev, {...newRecipe, id: newId}]);
    
  };
  const handleDeleteRecipe = (id) => {
    setRecipes((prev) => prev.filter((r) => !(id == r.id)) )

  }
  const handleEditRecipe = (id) => {
    setDefaultRecipe(recipes.find((r) => id == r.id ))
    console.log("hallo",id);
    

  }
  return (
    
    <>
      <Recipeeditor onSave={handleSaveRecipe} defaultRecipe={defaultRecipe}/>
      Hello World!
      <Recipelist onDelete={handleDeleteRecipe} recipes={recipes} onEdit={handleEditRecipe}/>
    </>
  );
}
