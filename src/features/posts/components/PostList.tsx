import { useEffect, useState } from "react";

interface Post {
  userId: number;
  id: number;
  title: string;
  body: string;
}

function PostList() {
  const [post, setPost] = useState<Post[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const Postdata = async () => {
      const controller = new AbortController();
      try {
        setError(null);
        setLoading(true);
        const response = await fetch(
          `https://jsonplaceholder.typicode.com/posts`,
          {
            signal: controller.signal,
          },
        );
        // handle if response not ok
        if (!response.ok) {
          throw new Error(`Response Error: ${response.status}`);
        }
        const data = await response.json();
        setPost(data);
      } catch (error) {
        // Ignore request cancellation errors
        if (error instanceof Error && error.name === "AbortError") {
          return;
        }
        setError(
          Error instanceof Error ? error.message : "Something went wrong.",
        );
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
      // Cleanup: cancel API request on unmount
      return () => {
        controller.abort();
      };
    };
    Postdata();
  }, []);
  return (
    <>
      {loading ? (
        <p>Loading...</p>
      ) : error ? (
        <p role="alert">{error}</p>
      ) : post.length === 0 ? (
        <p>No Data Available</p>
      ) : (
        <div>
          <h2>This is our Post List</h2>
          <div>
            {post.map((item) => {
              return (
                <div key={item.id}>
                  {error ? <p>{error}</p> : <p>{item.title}</p>}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </>
  );
}

export default PostList;
