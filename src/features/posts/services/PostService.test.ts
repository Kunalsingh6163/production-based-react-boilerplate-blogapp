import { describe, it, expect, vi, beforeEach } from "vitest";
import api from "../../../lib/axios";
import { getPosts } from "./PostService";
import type { Post } from "../types/Post.type";

// Mock the Axios instance
vi.mock("../../../lib/axios", () => ({
  default: {
    get: vi.fn(),
  },
}));

describe("PostService", () => {
  const mockPosts: Post[] = [
    {
      userId: 1,
      id: 1,
      title: "React Testing",
      body: "Learning unit testing",
    },
    {
      userId: 2,
      id: 2,
      title: "Vite",
      body: "Learning Vite",
    },
  ];

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("should call the posts API", async () => {
    vi.mocked(api.get).mockResolvedValue({
      data: mockPosts,
    });

    await getPosts();

    expect(api.get).toHaveBeenCalledWith("/posts");
  });

  it("should return the posts data", async () => {
    vi.mocked(api.get).mockResolvedValue({
      data: mockPosts,
    });

    const result = await getPosts();

    expect(result).toEqual(mockPosts);
    expect(result).toHaveLength(2);
  });
});
