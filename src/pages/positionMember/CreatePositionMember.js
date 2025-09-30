// src/pages/PositionMembers/CreatePositionMember.jsx
import React, { useState, useEffect, useContext } from "react";
import {
    Box,
    Button,
    TextField,
    Typography,
    Paper,
    MenuItem,
} from "@mui/material";
import { useNavigate, useLocation } from "react-router-dom";
import { ToastContext } from "../../utlities/toast";
import {
    createPositionMember,
    updatePositionMember,
} from "../../Apis/positionMemberApi";
import { getAllPositions } from "../../Apis/positionsApi";
import { getAllUsers } from "../../Apis/usersApi";

const CreatePositionMember = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const assignmentData = location.state?.assignmentData;
    const editMode = Boolean(assignmentData);

    const [userId, setUserId] = useState("");
    const [positionId, setPositionId] = useState("");
    const [startDate, setStartDate] = useState("");
    const [endDate, setEndDate] = useState("");
    const [isActive, setIsActive] = useState(true);

    const [users, setUsers] = useState([]);
    const [positions, setPositions] = useState([]);
    const [loading, setLoading] = useState(false);
    const [errors, setErrors] = useState({});

    const { showSuccess, showError } = useContext(ToastContext);

    useEffect(() => {
        if (editMode && assignmentData) {
            setUserId(assignmentData.userId || "");
            setPositionId(assignmentData.positionId || "");
            setIsActive(assignmentData.isActive ?? true);
            setStartDate(assignmentData.startDate || "");
            setEndDate(assignmentData.endDate || "");

        }
    }, [editMode, assignmentData]);

    useEffect(() => {
        const fetchDropdowns = async () => {
            try {
                const [usersRes, positionsRes] = await Promise.all([
                    getAllUsers(),
                    getAllPositions(),
                ]);
                setUsers(usersRes.data || []);
                setPositions(positionsRes.data || []);
            } catch (err) {
                showError("Failed to fetch users or positions.");
            }
        };
        fetchDropdowns();
    }, []);

    const validateForm = () => {
        const newErrors = {};
        if (!userId) newErrors.userId = "User is required.";
        if (!positionId) newErrors.positionId = "Position is required.";
        if (!startDate) newErrors.startDate = "Start Date is required.";
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!validateForm()) return;

        const payload = { userId, positionId, startDate, endDate, isActive };

        try {
            setLoading(true);
            let res;
            if (editMode) {
                res = await updatePositionMember(assignmentData.id, payload);
            } else {
                res = await createPositionMember(payload);
            }
            showSuccess(
                res.message || (editMode ? "Assignment updated!" : "Assignment created!")
            );
            setTimeout(() => navigate("/getpositionmembers"), 500);
        } catch (error) {
            const message =
                error.response?.data?.message ||
                (editMode ? "Failed to update assignment." : "Failed to create assignment.");
            showError(message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <Box
            sx={{ display: "flex", justifyContent: "center", alignItems: "center", py: 5 }}
        >
            <Paper sx={{ width: "50%", p: 5, borderRadius: 3, boxShadow: 6 }}>
                <Typography variant="h5" gutterBottom>
                    {editMode ? "Update Position Assignment" : "Assign Position"}
                </Typography>

                <form onSubmit={handleSubmit} noValidate>
                    {/* User Dropdown */}
                    <TextField
                        select
                        label="User"
                        value={userId}
                        onChange={(e) => setUserId(e.target.value)}
                        fullWidth
                        margin="normal"
                        error={!!errors.userId}
                        helperText={errors.userId}
                    >
                        {users.map((u) => (
                            <MenuItem key={u.id} value={u.id}>
                                {u.name}
                            </MenuItem>
                        ))}
                    </TextField>

                    {/* Position Dropdown */}
                    <TextField
                        select
                        label="Position"
                        value={positionId}
                        onChange={(e) => setPositionId(e.target.value)}
                        fullWidth
                        margin="normal"
                        error={!!errors.positionId}
                        helperText={errors.positionId}
                    >
                        {positions.map((p) => (
                            <MenuItem key={p.id} value={p.id}>
                                {p.name} ({p.type})
                            </MenuItem>
                        ))}
                    </TextField>

                    {/* Start Date */}
                    <TextField
                        type="date"
                        label="Start Date"
                        value={startDate}
                        onChange={(e) => setStartDate(e.target.value)}
                        fullWidth
                        margin="normal"
                        InputLabelProps={{ shrink: true }}
                        error={!!errors.startDate}
                        helperText={errors.startDate}
                    />

                    {/* End Date */}
                    <TextField
                        type="date"
                        label="End Date"
                        value={endDate}
                        onChange={(e) => setEndDate(e.target.value)}
                        fullWidth
                        margin="normal"
                        InputLabelProps={{ shrink: true }}
                    />

                    {/* Submit Button */}
                    <Button
                        type="submit"
                        variant="contained"
                        fullWidth
                        disabled={loading}
                        sx={{ mt: 3, backgroundColor: "#F37922" }}
                    >
                        {loading
                            ? editMode
                                ? "Updating..."
                                : "Assigning..."
                            : editMode
                                ? "Update Assignment"
                                : "Assign Position"}
                    </Button>
                </form>
            </Paper>
        </Box>
    );
};

export default CreatePositionMember;
