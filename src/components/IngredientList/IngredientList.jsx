// src/components/IngredientList/IngredientList.jsx
//IngredientList: A <ul> that renders the elements held in availableIngredients. Each ingredient rendered in this component should contain a button for adding the ingredient to the stack.
import Ingredient from "../Ingredient/Ingredient";

const IngredientList = ({ingredients,addToBurger}) => {
  return (
    <ul>
      {ingredients.map((ingredient, index) => {
        return (
          <li key={index} style={{ backgroundColor: ingredient.color }}>
            {ingredient.name} <button onClick={()=>addToBurger(ingredient)}>Add</button>
          </li>
        );
      })}
    </ul>
  );
};


export default IngredientList;


