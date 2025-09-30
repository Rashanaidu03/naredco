// src/Apis/eventApi.js
import axios from "axios";
import apiUrlOne from "../Config";

// ✅ Create an event
export const createEvent = async (formData) => {
    try {
        const response = await axios.post(
            `${apiUrlOne}/api/v1/event/events`,
            formData,
            { headers: { "Content-Type": "multipart/form-data" } }
        );
        return response.data;
    } catch (error) {
        console.error("Error creating event:", error);
        throw error;
    }
};

// ✅ Get all events
export const getAllEvents = async () => {
    try {
        const response = await axios.get(`${apiUrlOne}/api/v1/event/events`);
        return response.data;
    } catch (error) {
        console.error("Error fetching events:", error);
        throw error;
    }
};

// ✅ Update event
export const updateEvent = async (id, formData) => {
    try {
        const response = await axios.put(
            `${apiUrlOne}/api/v1/event/events/${id}`,
            formData,
            { headers: { "Content-Type": "multipart/form-data" } }
        );
        return response.data;
    } catch (error) {
        console.error("Error updating event:", error);
        throw error;
    }
};

// ✅ Delete event
export const deleteEvent = async (id) => {
    try {
        const response = await axios.delete(`${apiUrlOne}/api/v1/event/events/${id}`);
        return response.data;
    } catch (error) {
        console.error("Error deleting event:", error);
        throw error;
    }
};
