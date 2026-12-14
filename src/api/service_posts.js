import { API } from "./client.js";

export async function getServicePosts() {
  try {
    const { data } = await API.get("/service-posts");
    return data;
  } catch (error) {
    console.error(error);
    return [];
  }
}
