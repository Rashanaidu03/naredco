// src/Apis/newsArticleApi.js
import axios from "axios";
import apiUrlOne from "../Config";

// ✅ Create a news article
export const createNewsArticle = async (formData) => {
    try {
        const response = await axios.post(
            `${apiUrlOne}/api/v1/newsarticle/articles`,
            formData,
            {
                headers: { "Content-Type": "multipart/form-data" },
            }
        );
        return response.data;
    } catch (error) {
        console.error("Error creating news article:", error);
        throw error;
    }
};


// ✅ Get all news articles
export const getAllNewsArticles = async () => {
    try {
        const response = await axios.get(`${apiUrlOne}/api/v1/newsarticle/articles`);
        return response.data;
    } catch (error) {
        console.error("Error fetching news articles:", error);
        throw error;
    }
};

// ✅ Update a news article
export const updateNewsArticle = async (id, formData) => {
    try {
        const response = await axios.put(
            `${apiUrlOne}/api/v1/newsarticle/articles/${id}`,
            formData,
            {
                headers: { "Content-Type": "multipart/form-data" },
            }
        );
        return response.data;
    } catch (error) {
        console.error("Error updating news article:", error);
        throw error;
    }
};


// ✅ Delete a news article
export const deleteNewsArticle = async (id) => {
    try {
        const response = await axios.delete(
            `${apiUrlOne}/api/v1/newsarticle/articles/${id}`
        );
        return response.data;
    } catch (error) {
        console.error("Error deleting news article:", error);
        throw error;
    }
};




