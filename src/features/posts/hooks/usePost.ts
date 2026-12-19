import { useEffect, useState } from "react";
import type { Post } from "../types/Post.type";
import { getPosts } from "../services/PostService";

const usePost = () => {
  const [post, setPost] = useState<Post[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const fetchPost = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await getPosts();
        setPost(data);
      } catch (error) {
        console.error(`Something error`, error);
        // IMPORTANT: Update error state when API request fails
        setError("Failed to fetch posts. Please try again.");
      } finally {
        setLoading(false);
      }
    };
    fetchPost();
  }, []);
  return { post, error, loading };
};

export default usePost;
