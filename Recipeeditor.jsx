import { useState, useEffect } from "react";
export default function Recipeeditor({ onSave, defaultRecipe }) {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    ingredients: "",
    instructions: "",
  });
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (
      !formData.title ||
      !formData.description ||
      !formData.ingredients ||
      !formData.instructions
    ) {
      alert("Please fill in all fields!");
      return;
    }
    onSave(formData);
    setFormData({
      title: "",
      description: "",
      ingredients: "",
      instructions: "",
    });
  };

  useEffect(() => {
    setFormData(defaultRecipe);
  }, [defaultRecipe]);

  console.log("defaultrecipe: ", defaultRecipe);
  return (
    <>
      <form className="create-recipe" onSubmit={handleSubmit}>
        <table>
          <td>
            <input
              onChange={handleChange}
              name="title"
              placeholder="title"
              type="text"
              value={formData.title}
            />
          </td>
          <td>
            <input
              onChange={handleChange}
              name="description"
              placeholder="description"
              type="text"
              value={formData.description}
            />
          </td>
          <td>
            <input
              onChange={handleChange}
              name="ingredients"
              placeholder="ingredients"
              type="text"
              value={formData.ingredients}
            />
          </td>
          <td>
            <input
              onChange={handleChange}
              name="instructions"
              placeholder="instructions"
              type="text"
              value={formData.instructions}
            />
          </td>
        </table>
        <input type="submit" value="Submit"></input>
        <button className="close-btn">close</button>
      </form>
    </>
  );
}
