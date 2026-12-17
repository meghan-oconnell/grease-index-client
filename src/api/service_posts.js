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

export async function createServicePost(values = {}) {
  const token = window.localStorage.getItem("token");
  try {
    const { data } = await API.post("/service-posts", values, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return data;
  } catch (error) {
    console.error(error);
    throw error;
  }
}
