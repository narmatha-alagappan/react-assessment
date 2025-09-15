import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [blogs, setBlogs] = useState([]);
  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("blogs")) || [];
    setBlogs(stored);
  }, []);

  const handleDelete = (index) => {
    const updatedBlogs = blogs.filter((_, i) => i !== index);
    setBlogs(updatedBlogs);
    localStorage.setItem("blogs", JSON.stringify(updatedBlogs));
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>My Blogging Site</h1>
      <Link to="/add">
        <button>Add Blog</button>
      </Link>

      <div style={{ marginTop: "20px" }}>
        {blogs.length === 0 ? (
          <p>No blogs yet. Click "Add Blog".</p>
        ) : (
          blogs.map((blog, index) => (
            <div
              key={index}
              style={{
                border: "1px solid #ccc",
                margin: "10px",
                padding: "10px",
              }}
            >
              <h2>{blog.title}</h2>
              <p>{blog.description}</p>
              {blog.image && (
                <img src={blog.image} alt="blog" width="200" />
              )}
              <br />
              <Link to={`/blog/${index}`}>Read More</Link>
              <br /><br />
              <button onClick={() => handleDelete(index)}>Delete</button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default App;
