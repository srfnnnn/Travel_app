import React, { useState } from "react";

//Header - title 
function Header() {
  return (
    <div className="header">
      <h1>My travel app</h1>
    </div>
  );
}



function Form() {
  const [text, setText] = useState(""); //input 
  const [list, setList] = useState([]); //input items
  const [quantity, setQuantity] = useState(1);
  const [categories, setCategories] = useState("Clothes");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [destination, setDestination] = useState("");
  const totalItems = list.length;
  const packedItems = list.filter((item) => item.packed).length;
  const percentage = totalItems === 0 ? 0 : Math.round((packedItems / totalItems) * 100);


  const calculateDays = () => {
    if (!startDate || !endDate) return 0;
    const start = new Date(startDate);
    const end = new Date(endDate);
    const diff = end - start;
    return diff > 0 ? diff / (1000 * 60 * 60 * 24) + 1 : 0; // +1 counts first day
  };

  const calculateCountdown = () => {
    if (!startDate) return 0;
    const today = new Date();
    const start = new Date(startDate);
    const diff = start - today; // difference in milliseconds
    return diff > 0 ? Math.ceil(diff / (1000 * 60 * 60 * 24)) : 0;
  };


  const handleDelete = (indexToDelete) => {
    const confirmed = window.confirm("Are you sure you want to delete this item?");
    if (!confirmed) return;
    setList(list.filter((_, index) => index !== indexToDelete));
  };


  const handleAdd = () => {
    if (!text.trim()) return; //remove any spaces and avoid adding an empty input 

    setList([...list, { category: categories, quantity, name: text, packed: false }]);
    setText(""); // clear input after adding
    setQuantity(1);
    setCategories("Clothes");
  };

  function handleSubmit(e) {
    e.preventDefault();
  }

  function handleQuantityChange(e) {
    setQuantity(Number(e.target.value)); //change string to number - Number
  }

  function handleCategoryChange(e) {
    setCategories(String(e.target.value)); // update the state on input change 
  }
  //input change Number & String 

  function handleResetAll() {
    setList([]); // clears the entire list
  }

  const handleTogglePacked = (index) => {
    setList(list.map((item, i) => 
      i === index ? { ...item, packed: !item.packed } : item
  ));
};


  return (
    <div>
      <form onSubmit={handleSubmit}>
        <div className="add-form">
          <h3 className="section-title">Travel Details</h3>



          <input className="travelling" type="text" placeholder="Where are you travelling?" value={destination} onChange={(e) => setDestination(e.target.value)} />

          <div className="date-row">
            <label>From: </label>
            <input type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} />


            <label style={{ marginLeft: 10 }}>To: </label>
            <input type="date" value={endDate} onChange={(e) => setEndDate(e.target.value)} />
          </div>

          <p className="trip">
            📅 Trip to <b>{destination || "____"}</b> — <b>{calculateDays()}</b> days
          </p>

          {startDate && (
            <p className="countdown">
              ⏳ Countdown: <b>{calculateCountdown()}</b> day{calculateCountdown() !== 1 ? 's' : ''} left until your trip!
           </p>
          )}

        </div>

        <div className="packing-border">
          <div className="packing-section">
            <h3 className="section-title">Packing List</h3>

            <div className="packing-inputs">
              <select value={categories} onChange={handleCategoryChange}>
                <option value="Clothes">Clothes</option>
                <option value="Toiletories">Toiletories</option>
                <option value="Accessories">Accessories</option>
                <option value="Technology">Technology</option>
                <option value="Snacks">Snacks</option>
              </select>

              <select value={quantity} onChange={handleQuantityChange}>
                <option value="1">1</option>
                <option value="2">2</option>
                <option value="3">3</option>
                <option value="4">4</option>
                <option value="5">5</option>
                <option value="6">6</option>
                <option value="7">7</option>
                <option value="8">8</option>
                <option value="9">9</option>
                <option value="10">10</option>
              </select>

              <input
                type="text"
                placeholder="Enter travel item"
                value={text}
                onChange={(e) => setText(e.target.value)}
              />

              <button onClick={handleAdd}>
                Add
              </button>
            </div>
          </div>
        </div>

      </form>

      <PackingList items={list} onDelete={handleDelete} onTogglePacked={handleTogglePacked} />

      <Stats total={totalItems} packed={packedItems} percentage={percentage} />

      <div className="background">
        {percentage === 100 && totalItems > 0 && (
          <button className="reset-button" onClick={handleResetAll}>
            Reset List for New Trip
          </button>
        )}
      </div>



    </div>
  );
}


function PackingList({ items, onDelete, onTogglePacked }) {

  const groupedItems = items.reduce((groups, item, index) => {
    if (!groups[item.category]) {
      groups[item.category] = [];
    }
    groups[item.category].push({ ...item, index }); // keep index for delete
    return groups;
  }, {});

  return (
    <div className="list-border">
      <div className="list">
        {Object.keys(groupedItems).map((category) => (
          <div key={category} className="category-group">
            <h3>{category}</h3>
            <ul>
              {groupedItems[category].map((item) => (
                <Item 
                key={item.index}
                item={item}
                index={item.index}
                onDelete={onDelete}
                onTogglePacked={onTogglePacked}
                />
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

function Item({ item, onDelete, index, onTogglePacked }) {
  return (
    <li style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "5px" }}>

      <input
        type="checkbox"
        checked={item.packed}
        onChange={() => onTogglePacked(index)}

      />


      <span
        style={{
          textDecoration: item.packed ? "line-through" : "none",
          opacity: item.packed ? 0.5 : 1,
          flexGrow: 1,
          fontWeight: "bold",
          fontSize: 18,
        }}
      >
        {item.name} [{item.quantity}]
      </span>

      <button onClick={() => onDelete(index)}>
        🗑️
      </button>
    </li>
  );
}



function Stats({ total, packed, percentage }) {
  return (
    <footer className="stats">
      <em>
        You have {total} items in the list. You already packed {packed} ({percentage}%).
      </em>
    </footer>
  );
}


function App() {
  return (
    <div className="app">
      <Header />
      <Form />
    </div>
  );
}

export default App;
