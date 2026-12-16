
import axios from "axios";

const API_URL = "https://www.omdbapi.com/";
const API_KEY = import.meta.env.VITE_OMDB_API_KEY;

console.log("OMDb API key loaded:", Boolean(API_KEY));

// Search movies
export const searchMovies = async (query, page = 1) => {
  try {
    if (!API_KEY) {
      throw new Error("API key not loaded. Check your .env file.");
    }

    const response = await axios.get(API_URL, {
      params: {
        apikey: API_KEY,
        s: query,
        page,
        type: "movie"
      }
    });

    if (response.data.Response === "False") {
      throw new Error(response.data.Error);
    }

    return response.data;
  } catch (error) {
    throw new Error(
      error.response?.data?.Error || error.message
    );
  }
};

// Get movie details
export const getMovieDetails = async (id) => {
  try {
    if (!API_KEY) {
      throw new Error("API key not loaded. Check your .env file.");
    }

    const response = await axios.get(API_URL, {
      params: {
        apikey: API_KEY,
        i: id,
        plot: "full"
      }
    });

    if (response.data.Response === "False") {
      throw new Error(response.data.Error);
    }

    return response.data;
  } catch (error) {
    throw new Error(
      error.response?.data?.Error || error.message
    );
  }
};
