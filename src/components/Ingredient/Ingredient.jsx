///Create a component called Ingredient that can be reused by both src/components/IngredientList/IngredientList.jsx and src/components/BurgerStack/BurgerStack.jsx. It should display the name of a single ingredient, and conditionally render the add or remove button based on its parent.

// Apply conditional rendering within src/components/BurgerStack/BurgerStack.jsx, so that a message of ‘No Ingredients’ is displayed if there are no ingredients in the stack.


const Ingredient = ({ ingredient, onClick, buttonLabel }) => {
  return ( //destructuring 
    <li style={{ backgroundColor: ingredient.color }}>
      {ingredient.name}
      <button onClick={onClick}>{buttonLabel}</button>
    </li>
  );
};

export default Ingredient;






