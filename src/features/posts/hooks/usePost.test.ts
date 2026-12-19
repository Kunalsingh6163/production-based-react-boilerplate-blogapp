import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";

import { renderHook, waitFor } from "@testing-library/react";

import usePost from "./usePost";
import { getPosts } from "../services/PostService";
import type { Post } from "../types/Post.type";

// Mock the PostService module
vi.mock("../services/PostService", () => ({
  getPosts: vi.fn(),
}));

describe("usePost Hook", () => {
  // Mock API response
  const mockPosts: Post[] = [
    {
      userId: 1,
      id: 1,
      title: "Testing React",
      body: "Testing custom hooks",
    },
  ];

  // Reset mocks before every test
  beforeEach(() => {
    vi.clearAllMocks();
  });

  // Restore console spies after each test
  afterEach(() => {
    vi.restoreAllMocks();
  });

  // Test 1: Initial loading state
  it("should initially have loading state", () => {
    // Keep the API request pending
    vi.mocked(getPosts).mockReturnValue(new Promise<Post[]>(() => {}));

    const { result } = renderHook(() => usePost());

    expect(result.current.loading).toBe(true);
    expect(result.current.post).toEqual([]);
    expect(result.current.error).toBeNull();

    expect(getPosts).toHaveBeenCalledTimes(1);
  });

  // Test 2: Successful API response
  it("should fetch posts successfully", async () => {
    vi.mocked(getPosts).mockResolvedValue(mockPosts);

    const { result } = renderHook(() => usePost());

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    expect(result.current.post).toEqual(mockPosts);
    expect(result.current.error).toBeNull();
    expect(getPosts).toHaveBeenCalledTimes(1);
  });

  // Test 3: API error handling
  it("should handle API errors", async () => {
    // Mock console.error to keep test output clean
    const consoleErrorSpy = vi
      .spyOn(console, "error")
      .mockImplementation(() => {});

    // Simulate API failure
    vi.mocked(getPosts).mockRejectedValue(new Error("API failed"));

    const { result } = renderHook(() => usePost());

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    expect(result.current.error).toBe(
      "Failed to fetch posts. Please try again.",
    );

    expect(result.current.post).toEqual([]);
    expect(getPosts).toHaveBeenCalledTimes(1);
    expect(consoleErrorSpy).toHaveBeenCalledTimes(1);
  });
});
