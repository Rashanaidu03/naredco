import axios from "axios";
import apiUrlOne from "../Config";

// ✅ Assign a Position
export const createPositionMember = async (data) => {
    try {
        const response = await axios.post(
            `${apiUrlOne}/api/v1/position-members`,
            data,
            { headers: { "Content-Type": "application/json" } }
        );
        return response.data;
    } catch (error) {
        console.error("Error assigning position:", error);
        throw error;
    }
};

// ✅ Get All Assigned Members
export const getAllPositionMembers = async () => {
    try {
        const response = await axios.get(`${apiUrlOne}/api/v1/position-members`);
        return response.data;
    } catch (error) {
        console.error("Error fetching position members:", error);
        throw error;
    }
};

// ✅ Get Members by Position
export const getMembersByPosition = async (positionId) => {
    try {
        const response = await axios.get(
            `${apiUrlOne}/api/v1/position-members/position/${positionId}`
        );
        return response.data;
    } catch (error) {
        console.error("Error fetching members by position:", error);
        throw error;
    }
};

// ✅ Update Assignment
export const updatePositionMember = async (id, data) => {
    try {
        const response = await axios.put(
            `${apiUrlOne}/api/v1/position-members/${id}`,
            data,
            { headers: { "Content-Type": "application/json" } }
        );
        return response.data;
    } catch (error) {
        console.error("Error updating position member:", error);
        throw error;
    }
};

// ✅ Delete Assignment
export const deletePositionMember = async (id) => {
    try {
        const response = await axios.delete(
            `${apiUrlOne}/api/v1/position-members/${id}`
        );
        return response.data;
    } catch (error) {
        console.error("Error deleting position member:", error);
    }
};







