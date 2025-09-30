// src/Apis/noticeBoardApi.js
import axios from "axios";
import apiUrlOne from "../Config";

// ✅ Create a noticeboard article
export const createNoticeBoardArticle = async (formData) => {
    try {
        const response = await axios.post(
            `${apiUrlOne}/api/v1/noticeboard/notice-boards`,
            formData,
            {
                headers: { "Content-Type": "multipart/form-data" },
            }
        );
        return response.data;
    } catch (error) {
        console.error("Error creating noticeboard article:", error);
        throw error;
    }
};

export const getAllNoticeBoardArticles = async () => {
    try {
        const response = await axios.get(
            `${apiUrlOne}/api/v1/noticeboard/notice-boards`
        );
        return response.data;
    } catch (error) {
        console.error("Error fetching noticeboard articles:", error);
        throw error;
    }
};

// ✅ Update a noticeboard article
export const updateNoticeBoardArticle = async (id, formData) => {
    try {
        const response = await axios.put(
            `${apiUrlOne}/api/v1/noticeboard/notice-boards/${id}`,
            formData,
            {
                headers: { "Content-Type": "multipart/form-data" },
            }
        );
        return response.data;
    } catch (error) {
        console.error("Error updating noticeboard article:", error);
        throw error;
    }
};

// ✅ Delete a noticeboard article
export const deleteNoticeBoardArticle = async (id) => {
    try {
        const response = await axios.delete(
            `${apiUrlOne}/api/v1/noticeboard/notice-boards/${id}`
        );
        return response.data;
    } catch (error) {
        console.error("Error deleting noticeboard article:", error);
        throw error;
    }
};
