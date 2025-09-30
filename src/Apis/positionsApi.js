import axios from "axios";
import apiUrlOne from "../Config";

// ✅ Create Position
export const createPosition = async (data) => {
    try {
        const response = await axios.post(
            `${apiUrlOne}/api/v1/positions`,
            data,
            { headers: { "Content-Type": "application/json" } }
        );
        return response.data;
    } catch (error) {
        console.error("Error creating position:", error);
        throw error;
    }
};

// ✅ Get All Positions
export const getAllPositions = async (type = "") => {
    try {
        const response = await axios.get(
            `${apiUrlOne}/api/v1/positions${type ? `?type=${type}` : ""}`
        );
        return response.data;
    } catch (error) {
        console.error("Error fetching positions:", error);
        throw error;
    }
};

// ✅ Update Position
export const updatePosition = async (id, data) => {
    try {
        const response = await axios.put(
            `${apiUrlOne}/api/v1/positions/${id}`,
            data,
            { headers: { "Content-Type": "application/json" } }
        );
        return response.data;
    } catch (error) {
        console.error("Error updating position:", error);
        throw error;
    }
};

// ✅ Delete Position
export const deletePosition = async (id) => {
    try {
        const response = await axios.delete(`${apiUrlOne}/api/v1/positions/${id}`);
        return response.data;
    } catch (error) {
        console.error("Error deleting position:", error);
        throw error;
    }
};
