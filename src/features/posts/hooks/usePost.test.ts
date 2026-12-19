import { describe, it, expect, vi } from "vitest";
import { renderHook, waitFor } from "@testing-library/react";
import usePost from "./usePost";
import { getPosts } from "../services/PostService";
import type { Post } from "../types/Post.type";

// Mock the service function
vi.mock("../services/PostService", () => ({
  getPosts: vi.fn(),
}));

describe("usePost Hook", () => {
  const mockPosts: Post[] = [
    {
      userId: 1,
      id: 1,
      title: "Testing React",
      body: "Testing custom hooks",
    },
  ];

  it("should initially have loading state", () => {
    vi.mocked(getPosts).mockReturnValue(new Promise(() => {}));

    const { result } = renderHook(() => usePost());

    expect(result.current.loading).toBe(true);
    expect(result.current.post).toEqual([]);
  });

  it("should fetch posts successfully", async () => {
    vi.mocked(getPosts).mockResolvedValue(mockPosts);

    const { result } = renderHook(() => usePost());

    await waitFor(() => {
      expect(result.current.post).toEqual(mockPosts);
      expect(result.current.loading).toBe(false);
    });

    expect(result.current.error).toBeNull();
  });

  it("should handle API errors", async () => {
    vi.mocked(getPosts).mockRejectedValue(new Error("API failed"));

    const { result } = renderHook(() => usePost());

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
      expect(result.current.error).toBe(
        "Failed to fetch posts. Please try again.",
      );
    });
  });
});
