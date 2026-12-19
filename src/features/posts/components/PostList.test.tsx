import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import PostList from "./PostList";
import usePost from "../hooks/usePost";
import type { Post } from "../types/Post.type";

vi.mock("../hooks/usePost", () => ({
  default: vi.fn(),
}));

describe("PostList Component", () => {
  const mockPosts: Post[] = [
    {
      userId: 1,
      id: 1,
      title: "React Testing",
      body: "Learning React Testing Library",
    },
  ];

  // Reset mock state between test cases
  beforeEach(() => {
    vi.resetAllMocks();
  });

  // Test 1: Loading state
  it("should display loading message", () => {
    vi.mocked(usePost).mockReturnValue({
      post: [],
      loading: true,
      error: null,
    });

    render(<PostList />);

    // FIX: Match actual component text
    expect(screen.getByText("Loading posts...")).toBeInTheDocument();
  });

  // Test 2: Error state
  it("should display error message", () => {
    vi.mocked(usePost).mockReturnValue({
      post: [],
      loading: false,
      error: "Failed to fetch posts.",
    });

    render(<PostList />);

    expect(screen.getByText("Failed to fetch posts.")).toBeInTheDocument();
  });

  // Test 3: Successful post rendering
  it("should render posts successfully", () => {
    vi.mocked(usePost).mockReturnValue({
      post: mockPosts,
      loading: false,
      error: null,
    });

    render(<PostList />);

    // FIX: Match the actual rendered text including prefix
    expect(screen.getByText("Title: React Testing")).toBeInTheDocument();

    expect(
      screen.getByText("Body: Learning React Testing Library"),
    ).toBeInTheDocument();
  });
});
