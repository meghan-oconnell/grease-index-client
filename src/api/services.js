import { API } from "../constants.js";
import axios from "axios";

export async function getServices() {
  try {
    const { data } = await axios.get(API + "/services");
    return data;
  } catch (error) {
    console.error(error);
    return [];
  }
}
