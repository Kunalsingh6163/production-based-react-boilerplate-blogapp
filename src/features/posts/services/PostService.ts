//this is our service file

import api from "../../../lib/axios";
import type { Post } from "../types/Post";

export const getPosts = async (): Promise<Post[]> => {
  const response = await api.get<Post[]>("/posts");

  return response.data;
};

export const getPostById = async (id: number): Promise<Post> => {
  const response = await api.get<Post>(`/posts/${id}`);

  return response.data;
};
