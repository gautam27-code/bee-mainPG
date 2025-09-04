import React, { useState } from "react";

const AddLostItem = ({ fetchItems }) => {
    const [item, setItem] = useState({ name: "", description: "", category: "Electronics" });

    const handleChange = (e) => {
        setItem({ ...item, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        await fetch("http://localhost:5000/add-lost-items", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(item), 
        });
        setItem({ name: "", description: "", category: "Electronics" });
        fetchItems(); // Refresh lost items list
    };

    return (
        <div className="form-container">
            <h2>Add Lost Item</h2>
            <form onSubmit={handleSubmit}>
                <input type="text" name="name" placeholder="Item Name" value={item.name} onChange={handleChange} required />
                <textarea name="description" placeholder="Description" value={item.description} onChange={handleChange} required></textarea>
                <select name="category" value={item.category} onChange={handleChange}>
                    <option value="Electronics">Electronics</option>
                    <option value="Stationery">Stationery</option>
                    <option value="Gadgets">Gadgets</option>
                    <option value="Others">Others</option>
                </select>
                <button type="submit">Add Item</button>
            </form>
        </div>
    );
};

export default AddLostItem;
