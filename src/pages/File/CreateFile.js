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
import { createFile, updateFile } from "../../Apis/fileApi";
import { ToastContext } from "../../utlities/toast";
// import { ToastContext } from "./ToastProvider";

const CreateFile = () => {
    const navigate = useNavigate();
    const location = useLocation();

    const fileData = location.state?.fileData; // For edit
    const folderId = location.state?.folderId; // Needed for create
    const editMode = Boolean(fileData);

    const [name, setName] = useState("");
    const [order, setOrder] = useState("");
    const [isActive, setIsActive] = useState(true);
    const [file, setFile] = useState(null);
    const [loading, setLoading] = useState(false);

    const { showSuccess, showError } = useContext(ToastContext);

    // Pre-fill data if editing
    useEffect(() => {
        if (editMode && fileData) {
            setName(fileData.name || "");
            setOrder(fileData.order || "");
            setIsActive(fileData.isActive ?? true);

            // Show existing file name
            if (fileData.file) {
                const filename = fileData.file.split("/").pop();
                setFile({ name: filename, url: fileData.file });
            }
        }
    }, [editMode, fileData]);

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!name) {
            showError("Please enter a file name.");
            return;
        }

        const formData = new FormData();
        if (file && file instanceof File) formData.append("file", file);
        formData.append("name", name);
        formData.append("order", order);
        formData.append("isActive", isActive);

        try {
            setLoading(true);
            let res;

            if (editMode) {
                res = await updateFile(fileData._id || fileData.id, formData);
            } else {
                if (!folderId) {
                    showError("Folder ID is missing.");
                    setLoading(false);
                    return;
                }
                formData.append("folderId", folderId);
                res = await createFile(formData);
            }

            showSuccess(res);
            setTimeout(() => navigate(`/getadminfiles/${folderId}`), 500);
        } catch (error) {
            const message = error.response?.data || (editMode ? "Failed to update file." : "Failed to create file.");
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
                    {editMode ? "Update File" : "Create File"}
                </Typography>

                <form onSubmit={handleSubmit}>
                    <TextField
                        label="File Name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        fullWidth
                        margin="normal"
                    />

                    <TextField
                        label="Order"
                        type="number"
                        value={order}
                        onChange={(e) => setOrder(e.target.value)}
                        fullWidth
                        margin="normal"
                    />

                    <Button
                        variant="outlined"
                        component="label"
                        fullWidth
                        sx={{ mt: 2  }}
                    >
                        {file ? file.name : "Upload File"}
                        <input
                            type="file"
                            hidden
                            onChange={(e) => setFile(e.target.files[0])}
                        />
                    </Button>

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

                    <Button
                        type="submit"
                        variant="contained"
                        fullWidth
                        disabled={loading}
                        sx={{ mt: 3 ,   backgroundColor: "#F37922",}}
                    >
                        {loading
                            ? editMode
                                ? "Updating..."
                                : "Creating..."
                            : editMode
                                ? "Update File"
                                : "Create File"}
                    </Button>
                </form>
            </Paper>
        </Box>
    );
};

export default CreateFile;
