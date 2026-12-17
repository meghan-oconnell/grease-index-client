import { API } from "./client.js";

export async function getServicePosts(filters = {}) {
  try {
    const { data } = await API.get("/service-posts", { params: filters });
    return data;
  } catch (error) {
    console.error(error);
    return [];
  }
}
