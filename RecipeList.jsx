import Recipeeditor from "./Recipeeditor"
export default function Recipelist({ onDelete, onEdit, recipes }) {

  

  const handleDelete = (id) =>  {
    onDelete(id);
  }
  const handleEdit = (id) => {
    onEdit(id)
  }

  return (
    <>
    <p>Das Rezeptbuch</p>

      <table>
        <thead>
          <tr>
            <td>id</td>
            <td>title</td>
            <td>description</td>
            <td>ingredients</td>
            <td>instructions</td>
          </tr>
        </thead>
        <tbody>
          {recipes.map((r) => {
            return (
            <tr key={r.id}>
              <td name="id" value={r.id}>{r.id}</td>
              <td name="title" value={r.title}>{r.title}</td>
              <td name="description" value={r.description}>{r.description}</td>
              <td name="ingredients" value={r.ingredients}>{r.ingredients}</td>
              <td name="instructions" value={r.instructions}>{r.instructions}</td>
              <button onClick={() => handleDelete(r.id)}>Delete</button>
              <button onClick={() => handleEdit(r.id)}>Edit</button>
            </tr>
            )
          })}
        </tbody> 
      </table>
    </>
  );
}
