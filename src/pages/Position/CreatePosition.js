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
import { updatePosition, createPosition } from "../../Apis/positionsApi";

const CreatePosition = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const positionData = location.state?.positionData;
    const editMode = Boolean(positionData);

    const [name, setName] = useState("");
    const [type, setType] = useState("EC");
    const [loading, setLoading] = useState(false);
    const [errors, setErrors] = useState({});

    const { showSuccess, showError } = useContext(ToastContext);

    useEffect(() => {
        if (editMode && positionData) {
            setName(positionData.name || "");
            setType(positionData.type || "EC");
        }
    }, [editMode, positionData]);

    const validateForm = () => {
        const newErrors = {};
        if (!name.trim()) newErrors.name = "Name is required.";
        if (!type.trim()) newErrors.type = "Type is required.";
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!validateForm()) return;

        const payload = { name, type };

        try {
            setLoading(true);
            let res;
            if (editMode) {
                res = await updatePosition(positionData.id, payload);
            } else {
                res = await createPosition(payload);
            }
            showSuccess(res.message || (editMode ? "Position updated!" : "Position created!"));
            setTimeout(() => navigate("/positions"), 500);
        } catch (error) {
            const message =
                error.response?.data?.message ||
                (editMode ? "Failed to update position." : "Failed to create position.");
            showError(message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center" }}>
            <Paper sx={{ width: "50%", p: 5, borderRadius: 3, boxShadow: 6 }}>
                <Typography variant="h5" gutterBottom>
                    {editMode ? "Update Position" : "Create Position"}
                </Typography>

                <form onSubmit={handleSubmit} noValidate>
                    <TextField
                        label="Name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        fullWidth
                        margin="normal"
                        error={!!errors.name}
                        helperText={errors.name}
                    />
                    {/* <TextField
                        label="Type"
                        select
                        value={type}
                        onChange={(e) => setType(e.target.value)}
                        fullWidth
                        margin="normal"
                        error={!!errors.type}
                        helperText={errors.type}
                    >
                        <MenuItem value="EC">EC</MenuItem>
                        <MenuItem value="Advisory">Advisory</MenuItem>
                    </TextField> */}

                    <TextField
                        label="Type"
                        value="EC"
                        fullWidth
                        margin="normal"
                        InputProps={{ readOnly: true }}
                    />

                    <Button
                        type="submit"
                        variant="contained"
                        fullWidth
                        disabled={loading}
                        sx={{ mt: 3, backgroundColor: "#F37922" }}
                    >
                        {loading ? (editMode ? "Updating..." : "Creating...") : editMode ? "Update Position" : "Create Position"}
                    </Button>
                </form>
            </Paper>
        </Box>
    );
};

export default CreatePosition;
