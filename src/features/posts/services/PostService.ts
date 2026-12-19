/* eslint-disable @typescript-eslint/no-unused-vars */
//this is our service file
<<<<<<< HEAD

import api from "../../../lib/axios";
import type { Post } from "../types/Post";
=======
import api from "../../../lib/axios.js";
import type { Post } from "../types/Post.type.js";
>>>>>>> 12ad68d8d85f06ebfa1e5ab91d8a8b38edf97428

export const getPosts = async (): Promise<Post[]> => {
  const response = await api.get<Post[]>("/posts");

  return response.data;
};

<<<<<<< HEAD
export const getPostById = async (id: number): Promise<Post> => {
  const response = await api.get<Post>(`/posts/${id}`);

=======
export const getPostById = async (_id: number): Promise<Post[]> => {
  const response = await api.get<Post[]>("/posts/${id}");
>>>>>>> 12ad68d8d85f06ebfa1e5ab91d8a8b38edf97428
  return response.data;
};
