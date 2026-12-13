import { API } from "../constants.js";
import axios from "axios";

export async function getServicePosts() {
  try {
    const { data } = await axios.get(API + "/service-posts");
    return data;
  } catch (error) {
    console.error(error);
    return [];
  }
}
