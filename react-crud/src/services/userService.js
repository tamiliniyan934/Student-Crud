import axios from "axios";

const API_URL = "http://localhost:8080/api/users";

// GET ALL USERS
export const getAllUsers = () => {
    return axios.get(API_URL);
};

// GET USER BY ID
export const getUserById = (id) => {
    return axios.get(`${API_URL}/${id}`);
};

// CREATE USER
export const createUser = (user) => {
    return axios.post(API_URL, user);
};