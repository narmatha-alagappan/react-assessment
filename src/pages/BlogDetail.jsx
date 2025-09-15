import { useParams, Link } from "react-router-dom";

function BlogDetail() {
  const { id } = useParams();
  const blogs = JSON.parse(localStorage.getItem("blogs")) || [];
  const blog = blogs[id];

  if (!blog) {
    return (
      <div>
        <h2>Blog not found</h2>
        <Link to="/">Go Back</Link>
      </div>
    );
  }

  return (
    <div style={{ padding: "20px" }}>
      <h2>{blog.title}</h2>
      <p>{blog.description}</p>
      {blog.image && <img src={blog.image} alt="blog" width="300" />}
      <br /><br />
      <Link to="/">Go Back</Link>
    </div>
  );
}

export default BlogDetail;
