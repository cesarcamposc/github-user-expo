import axios from "axios";
import { GithubUser } from "../types/github.types";

const GITHUB_API_URL =
    "https://api.github.com";

    //función para obtener el usuario
    export const fetchGithubUser = async (username: string) => {
        try {
            const response = await axios.get<GithubUser>(`${GITHUB_API_URL}/users/${username}`);
            return response.data;
        } catch (error) {
            throw error;
        }
    };