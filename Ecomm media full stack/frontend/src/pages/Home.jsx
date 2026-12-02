import axios from "axios";
import { useState } from "react";

const Home  = () => {
    const [title, setTitle] = useState("");
    const [price, setPrice] = useState("");
    const [image, setImage] = useState(null);
    const handleSubmit = async (e) => {
        e.preventDefault();
        const formData = new FormData();
        formData.append("title", title);
        formData.append("price", price);
        formData.append("image", image);
        await axios.post(
            "http://localhost:5000/products/create",
            formData
        );
        alert("Product Created");
    };
    
    return (
        <form onSubmit={handleSubmit}>
            <input
                type="text"
                placeholder="Title"
                onChange={(e) => setTitle(e.target.value)}
            />
            <input
                type="number"
                placeholder="Price"
                onChange={(e) => setPrice(e.target.value)}
            />
            <input
                type="file"
                onChange={(e) => setImage(e.target.files[0])}
            />
            <button>Create</button>
        </form>
    );
};

export default Home;
