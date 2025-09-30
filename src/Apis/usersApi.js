import axios from "axios";
import apiUrlOne from "../Config";

// Get all users
export const getAllUsers = async () => {
    try {
        const response = await axios.get(`${apiUrlOne}/api/v1/user/users`);
        return response.data;
    } catch (error) {
        console.error("Error fetching users:", error);
        throw error;
    }
};

// Get user by ID
export const getUserById = async (userId) => {
    try {
        const response = await axios.get(`${apiUrlOne}/api/v1/user/users/${userId}`);
        return response.data;
    } catch (error) {
        console.error("Error fetching user:", error);
        throw error;
    }
};

// Create a new user
export const createUser = async (userData) => {
    try {
        const response = await axios.post(`${apiUrlOne}/api/v1/user/users`, userData);
        return response.data;
    } catch (error) {
        console.error("Error creating user:", error);
        throw error;
    }
};

// Update a user by ID
export const updateUser = async (userId, userData) => {
    try {
        const response = await axios.put(`${apiUrlOne}/api/v1/user/users/${userId}`, userData);
        return response.data;
    } catch (error) {
        console.error("Error updating user:", error);
        throw error;
    }
};

// Delete a user by ID
export const deleteUser = async (userId) => {
    try {
        const response = await axios.delete(`${apiUrlOne}/api/v1/user/users/${userId}`);
        return response.data;
    } catch (error) {
        console.error("Error deleting user:", error);
        throw error;
    }
};
