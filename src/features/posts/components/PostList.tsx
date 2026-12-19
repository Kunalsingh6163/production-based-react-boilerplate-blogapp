import usePost from "../hooks/usePost";
function PostList() {
  const { post, error, loading } = usePost();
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
