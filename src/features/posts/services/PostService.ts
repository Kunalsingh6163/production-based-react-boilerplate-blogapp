/* eslint-disable @typescript-eslint/no-unused-vars */
//this is our service file
import api from "../../../lib/axios.js";
import type { Post } from "../types/Post.type.js";

export const getPosts = async (): Promise<Post[]> => {
  const response = await api.get<Post[]>("/posts");

  return response.data;
};

export const getPostById = async (_id: number): Promise<Post[]> => {
  const response = await api.get<Post[]>("/posts/${id}");
  return response.data;
};
