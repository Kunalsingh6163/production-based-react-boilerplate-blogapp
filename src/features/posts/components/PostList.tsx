import usePost from "../hooks/usePost";
import styles from "./Postlist.module.css";

function PostList() {
  const { post, error, loading } = usePost();

  return (
    <>
      {loading ? (
        <p className={styles.loading}>Loading posts...</p>
      ) : error ? (
        <p role="alert">{error}</p>
      ) : post.length === 0 ? (
        <p>No Data Available</p>
      ) : (
        <div>
          <h2 className={styles.title}>Post List</h2>
          <div>
            {post.map((item) => {
              return (
                <div key={item.id} className={styles.postCard}>
                  <p>Title: {item.title}</p>
                  <p>Body: {item.body}</p>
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
