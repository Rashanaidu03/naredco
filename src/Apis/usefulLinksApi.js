// src/Apis/usefulLinksApi.js
import axios from "axios";
import apiUrlOne from "../Config";

// ✅ Create a useful link
export const createUsefulLink = async (data) => {
    try {
        const response = await axios.post(
            `${apiUrlOne}/api/v1/links/useful-links`,
            data,
            {
                headers: { "Content-Type": "application/json" },
            }
        );
        return response.data;
    } catch (error) {
        console.error("Error creating useful link:", error);
        throw error;
    }
};

// ✅ Get all useful links
export const getAllUsefulLinks = async () => {
    try {
        const response = await axios.get(`${apiUrlOne}/api/v1/links/useful-links`);
        return response.data;
    } catch (error) {
        console.error("Error fetching useful links:", error);
        throw error;
    }
};

// ✅ Update a useful link
export const updateUsefulLink = async (id, data) => {
    try {
        const response = await axios.put(
            `${apiUrlOne}/api/v1/links/useful-links/${id}`,
            data,
            {
                headers: { "Content-Type": "application/json" },
            }
        );
        return response.data;
    } catch (error) {
        console.error("Error updating useful link:", error);
        throw error;
    }
};

// ✅ Delete a useful link
export const deleteUsefulLink = async (id) => {
    try {
        const response = await axios.delete(`${apiUrlOne}/api/v1/links/useful-links/${id}`);
        return response.data;
    } catch (error) {
        console.error("Error deleting useful link:", error);
        throw error;
    }
};
