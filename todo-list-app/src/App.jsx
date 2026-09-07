import { useState } from "react";
import Button from "react-bootstrap/Button";
import "bootstrap/dist/css/bootstrap.min.css";

const initialItems = ["Milk", "Bread", "Eggs"];

function GroceryApp() {
  const [items, setItems] = useState([...initialItems]);

  function markBought(index) {
    const updatedItems = items.map((item, itemIndex) => {
      if (itemIndex === index && !item.startsWith("✓ ")) {
        return `✓ ${item}`;
      }
      return item;
    });

    setItems(updatedItems);
  }

  function resetList() {
    setItems([...initialItems]);
  }

  return (
    <div className="m-3">
      <ul>
        {items.map((item, index) => (
          <li key={index}>
            {item}
            <Button variant="success" className="ms-2" onClick={() => markBought(index)}>
              Bought
            </Button>
          </li>
        ))}
      </ul>

      <Button variant="secondary" onClick={resetList}>
        Reset
      </Button>
    </div>
  );
}

export default GroceryApp;
