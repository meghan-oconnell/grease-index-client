import { API } from "./client.js";

export async function getServices() {
  try {
    const { data } = await API.get("/services");
    return data;
  } catch (error) {
    console.error(error);
    return [];
  }
}
