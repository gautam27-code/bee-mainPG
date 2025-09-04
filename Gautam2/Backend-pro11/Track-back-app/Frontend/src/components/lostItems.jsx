import React, { useEffect, useState } from "react";

const LostItems = () => {
    const [lostItems, setLostItems] = useState([]);

    const fetchItems = async () => {
        const response = await fetch("http://localhost:5000/lost-item");
        const data = await response.json();
        setLostItems(data);
    };

    useEffect(() => {
        fetchItems();
    }, []);

    const handleDelete = async (index) => {
        await fetch(`http://localhost:5000/lost-items/${index}`, { method: "DELETE" });
        fetchItems(); // Refresh the list
    };

    return (
        <div className="lost-items-container">
            <h2>Lost Items</h2>
            <div className="items-grid">
                {lostItems.length === 0 ? <p>No lost items found.</p> : 
                    lostItems.map((item, index) => (
                        <div key={index} className="item-card">
                            <h3>{item.name}</h3>
                            <p>{item.description}</p>
                            <span className="category">{item.category}</span>
                            <button onClick={() => handleDelete(index)}>Delete</button>
                        </div>
                    ))}
            </div>
        </div>
    );
};

export default LostItems;
