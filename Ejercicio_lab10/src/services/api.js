import axios from "axios";

export default axios.create({
  baseURL: "https://sisacad-enrollments-backend.vercel.app/restful",
});