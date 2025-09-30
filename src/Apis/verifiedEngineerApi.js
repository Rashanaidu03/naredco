// src/Apis/verifiedEngineerApi.js
import axios from "axios";
import apiUrlOne from "../Config";

// ✅ Create a verified engineer
export const createVerifiedEngineer = async (formData) => {
    try {
        const response = await axios.post(
            `${apiUrlOne}/api/v1/engineers/verified-engineers`,
            formData,
            {
                headers: { "Content-Type": "multipart/form-data" },
            }
        );
        return response.data;
    } catch (error) {
        console.error("Error creating verified engineer:", error);
        throw error;
    }
};


// ✅ Get all verified engineers
export const getAllVerifiedEngineers = async () => {
    try {
        const response = await axios.get(
            `${apiUrlOne}/api/v1/engineers/verified-engineers`
        );
        return response.data;
    } catch (error) {
        console.error("Error fetching verified engineers:", error);
        throw error;
    }
};

// ✅ Update a verified engineer
export const updateVerifiedEngineer = async (id, formData) => {
    try {
        const response = await axios.put(
            `${apiUrlOne}/api/v1/engineers/verified-engineers/${id}`,
            formData,
            {
                headers: { "Content-Type": "multipart/form-data" },
            }
        );
        return response.data;
    } catch (error) {
        console.error("Error updating verified engineer:", error);
        throw error;
    }
};

// ✅ Delete a verified engineer
export const deleteVerifiedEngineer = async (id) => {
    try {
        const response = await axios.delete(
            `${apiUrlOne}/api/v1/engineers/verified-engineers/${id}`
        );
        return response.data;
    } catch (error) {
        console.error("Error deleting verified engineer:", error);
        throw error;
    }
};
