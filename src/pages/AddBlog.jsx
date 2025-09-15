import { useState } from "react";
import { useNavigate } from "react-router-dom";

function AddBlog() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState("");
  const navigate = useNavigate();

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      setImage(reader.result); 
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const newBlog = { title, description, image };
    const existing = JSON.parse(localStorage.getItem("blogs")) || [];
    existing.push(newBlog);
    localStorage.setItem("blogs", JSON.stringify(existing));

    navigate("/"); 
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Add a New Blog</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        /><br /><br />

        <textarea
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
        /><br /><br />

        <input
          type="file"
          accept="image/*"
          onChange={handleImageUpload}
        /><br /><br />

        {image && <img src={image} alt="preview" width="200" />}
        <br /><br />

        <button type="submit">Save Blog</button>
      </form>
    </div>
  );
}

export default AddBlog;
