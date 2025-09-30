import React, { useState, useEffect, useContext } from "react";
import {
    Box,
    Button,
    TextField,
    Typography,
    Paper,
    FormControlLabel,
    Switch,
} from "@mui/material";
import { useNavigate, useLocation } from "react-router-dom";
import { createFolder, updateFolder } from "../../Apis/folderApi";
import { ToastContext } from "../../utlities/toast";

const CreateFolder = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const folderData = location.state?.folderData;
    const editMode = Boolean(folderData);

    const [name, setName] = useState("");
    const [order, setOrder] = useState("");
    const [isActive, setIsActive] = useState(true);
    const [loading, setLoading] = useState(false);

    const { showSuccess, showError } = useContext(ToastContext);

    // Prefill form if editing
    useEffect(() => {
        if (editMode && folderData) {
            setName(folderData.name || "");
            setOrder(folderData.order || "");
            setIsActive(folderData.isActive ?? true);
        }
    }, [editMode, folderData]);

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!name) {
            showError("Please enter a folder name.");
            return;
        }

        const formData = { name, order, isActive };

        try {
            setLoading(true);

            let res;
            if (editMode) {
                res = await updateFolder(folderData._id || folderData.id, formData);
            } else {
                res = await createFolder(formData);
            }

            // Show toast using backend message
            showSuccess(res);

            setTimeout(() => navigate("/getadminfolders"), 500);
        } catch (error) {
            // Extract backend error message if available
            const message = error.response?.data || (editMode ? "Failed to update folder." : "Failed to create folder.");
            showError(message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <Box
            sx={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                px: 3,
                py: 4,
            }}
        >
            <Paper sx={{ width: "40%", p: 5, borderRadius: 3, boxShadow: 6 }}>
                <Typography variant="h5" gutterBottom>
                    {editMode ? "Update Folder" : "Create Folder"}
                </Typography>

                <form onSubmit={handleSubmit}>
                    {/* Folder Name */}
                    <TextField
                        label="Folder Name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        fullWidth
                        margin="normal"
                        InputProps={{
                            sx: {
                                height: 40,
                                "& .MuiInputBase-input": { padding: "8px 14px" },
                            },
                        }}
                    />

                    {/* Order */}
                    <TextField
                        label="Order"
                        type="number"
                        value={order}
                        onChange={(e) => setOrder(e.target.value)}
                        fullWidth
                        margin="normal"
                        InputProps={{
                            sx: {
                                height: 40,
                                "& .MuiInputBase-input": { padding: "8px 14px" },
                            },
                        }}
                    />

                    {/* Status Toggle */}
                    <FormControlLabel
                        control={
                            <Switch
                                checked={isActive}
                                onChange={(e) => setIsActive(e.target.checked)}
                                color="primary"
                            />
                        }
                        label={isActive ? "Active" : "Inactive"}
                        sx={{ mt: 2 }}
                    />

                    {/* Submit Button */}
                    <Button
                        type="submit"
                        variant="contained"
                        color="primary"
                        fullWidth
                        disabled={loading}
                        sx={{ mt: 3, backgroundColor: "#F37922", }}
                    >
                        {loading ? (editMode ? "Updating..." : "Creating...") : editMode ? "Update Folder" : "Create Folder"}
                    </Button>
                </form>
            </Paper>
        </Box>
    );
};

export default CreateFolder;
