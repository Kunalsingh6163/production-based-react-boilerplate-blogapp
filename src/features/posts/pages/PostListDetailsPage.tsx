
import { useParams, useNavigate } from "react-router-dom";
import usePost from "../hooks/usePost";

function PostDetailsPage() {
  // Get the parameter defined in AppRoutes.tsx
  const { postId } = useParams<{ postId: string }>();

  const navigate = useNavigate();

  const { post, loading, error } = usePost();

  if (loading) {
    return <p>Loading post details...</p>;
  }

  if (error) {
    return <p role="alert">{error}</p>;
  }

  // Convert URL parameter into a number
  const id = Number(postId);

  // Validate the ID
  if (!postId || !Number.isInteger(id) || id <= 0) {
    return <h2>Invalid Post ID</h2>;
  }

  // Find the requested post
  const postItem = post.find((item) => item.id === id);

  if (!postItem) {
    return (
      <div>
        <h2>Post not found!</h2>
        <button onClick={() => navigate("/posts")}>
          Back to Posts
        </button>
      </div>
    );
  }

  return (
    <div className="post-details">
      <button onClick={() => navigate("/posts")}>
        Back to Posts
      </button>

      <h2>{postItem.title}</h2>

      <p>{postItem.body}</p>

      <small>Post ID: {postItem.id}</small>
    </div>
  );
}

export default PostDetailsPage;
