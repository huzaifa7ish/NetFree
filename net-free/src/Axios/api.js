import axios from "axios";

const API_KEY = '219ddfb762c8bb3d67e7983b46cdb6e8';
const READ_ACCESS_TOKEN = 'eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIyMTlkZGZiNzYyYzhiYjNkNjdlNzk4M2I0NmNkYjZlOCIsIm5iZiI6MTc1MDI0MDQzNS44NDksInN1YiI6IjY4NTI4Y2IzNjZhMzA2ODI3OWI2ZTM5NCIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.54sKHN_xMZSWpHtkb9Y4z-CTclMQg89RE0yLC0bO258';

const api = axios.create({
  baseURL: 'https://api.themoviedb.org/3',
  headers: {
    Authorization: `Bearer ${READ_ACCESS_TOKEN}`,
    'Content-Type': 'application/json',
  },
});
export default api;