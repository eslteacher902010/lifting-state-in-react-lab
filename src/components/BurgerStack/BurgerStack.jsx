// src/components/BurgerStack/BurgerStack.jsx
//BurgerStack: A <ul> that renders the elements held in stack. Each ingredient rendered in this component should contain a button for removing the ingredient from the stack.
import Ingredient from "../Ingredient/Ingredient";

const BurgerStack = ({ stack, removeFromBurger }) => {
if (stack.length === 0) {
    return <p>No Ingredients</p>;   
  }
    return (
    <ul>
      {stack.map((ingredient, index) => (
        <Ingredient
          key={index}
          ingredient={ingredient}
          onClick={() => removeFromBurger(index)}
          buttonLabel="Remove"
        />
      ))}
    </ul>
  );
};

export default BurgerStack;


///just changed this file to see how it looks