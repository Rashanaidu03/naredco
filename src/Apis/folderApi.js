import axios from "axios";
import apiUrlOne from "../Config";

// Get all folders
export const getAllFolders = async () => {
    try {
        const response = await axios.get(`${apiUrlOne}/api/v1/folder/folders`);
        return response.data;
    } catch (error) {
        console.error("Error fetching folders:", error);
        throw error;
    }
};

// Create a new folder
export const createFolder = async (folderData) => {
    try {
        const response = await axios.post(
            `${apiUrlOne}/api/v1/folder/folders`,
            folderData,
            { headers: { "Content-Type": "application/json" } }
        );
        return response.data;
    } catch (error) {
        console.error("Error creating folder:", error);
        throw error;
    }
};

// Update a folder by ID
export const updateFolder = async (folderId, folderData) => {
    try {
        const response = await axios.put(
            `${apiUrlOne}/api/v1/folder/folders/${folderId}`,
            folderData,
            { headers: { "Content-Type": "application/json" } }
        );
        return response.data; // { success, message, updatedFolder }
    } catch (error) {
        console.error("Error updating folder:", error);
        throw error;
    }
};

// Soft delete a folder by ID
export const deleteFolder = async (folderId) => {
    try {
        const response = await axios.delete(`${apiUrlOne}/api/v1/folder/folders/${folderId}`);
        return response.data; // { success, message }
    } catch (error) {
        console.error("Error deleting folder:", error);
        throw error;
    }
};

// Toggle folder active status
export const toggleFolderActive = async (folderId) => {
    try {
        const response = await axios.patch(`${apiUrlOne}/api/v1/folder/folders/${folderId}/toggle-active`);
        return response.data; // { success, message, folder }
    } catch (error) {
        console.error("Error toggling folder status:", error);
        throw error;
    }
};
