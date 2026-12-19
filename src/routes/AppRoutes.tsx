import { Routes, Route, Navigate } from "react-router-dom";

import PostListPage from "../features/posts/pages/PostListPage";
import PostDetailsPage from "../features/posts/pages/PostListDetailsPage";

function AppRoutes() {
  return (
    <Routes>
      {/* Default route */}
      <Route path="/" element={<Navigate to="/posts" replace />} />

      {/* Post listing */}
      <Route path="/posts" element={<PostListPage />} />

      {/* Dynamic post details */}
      <Route path="/posts/:postId" element={<PostDetailsPage />} />

      {/* Invalid route */}
      <Route path="*" element={<h2>404 - Page Not Found</h2>} />
    </Routes>
  );
}

export default AppRoutes;
