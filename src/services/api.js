import axios from "axios";

export const getTasks = async () => {
  try {
    const response = await axios.get(
      "https://jsonplaceholder.typicode.com/todos?_limit=10"
    );

    return response.data;
  } catch (error) {
    throw new Error(
      "Unable to fetch tasks",
      {
        cause: error,
      }
    );
  }
};