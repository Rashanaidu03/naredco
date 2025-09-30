import React, { useState, useEffect } from "react";
import {
    Box,
    Typography,
    Button,
    CircularProgress,
    Table,
    TableHead,
    TableBody,
    TableCell,
    TableRow,
    TableContainer,
    Paper,
    Chip,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogContentText,
    DialogActions,
    Snackbar,
    Menu,
    MenuItem,
    IconButton,
} from "@mui/material";
import MuiAlert from "@mui/material/Alert";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import { useNavigate, useParams } from "react-router-dom";
import { getFilesByFolder, deleteFile, updateFile } from "../../Apis/fileApi";

const GetAdminFiles = () => {
    const [files, setFiles] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [openConfirm, setOpenConfirm] = useState(false);
    const [selectedId, setSelectedId] = useState(null);
    const [snackbar, setSnackbar] = useState({ open: false, message: "", severity: "success" });
    const [anchorEl, setAnchorEl] = useState(null);
    const [selectedFile, setSelectedFile] = useState(null);

    const { folderId } = useParams();
    const navigate = useNavigate();

    // Fetch files by folder
    const fetchFiles = async () => {
        try {
            setLoading(true);
            const response = await getFilesByFolder(folderId);
            setFiles(response?.data || []);
            setError(null);
        } catch (err) {
            console.error(err);
            setError("Failed to fetch files.");
        } finally {
            setLoading(false);
        }
    };


    useEffect(() => {
        fetchFiles();
    }, [folderId]);

    // Menu actions
    const handleMenuOpen = (event, file) => {
        setAnchorEl(event.currentTarget);
        setSelectedFile(file);
    };
    const handleMenuClose = () => {
        setAnchorEl(null);
        setSelectedFile(null);
    };

    // Delete actions
    const confirmDelete = (id) => {
        setSelectedId(id);
        setOpenConfirm(true);
        handleMenuClose();
    };

    const handleDelete = async () => {
        try {
            await deleteFile(selectedId);
            setFiles((prev) => prev.filter((f) => (f._id || f.id) !== selectedId));
            setSnackbar({ open: true, message: "File deleted successfully!", severity: "success" });
        } catch (err) {
            console.error(err);
            setSnackbar({ open: true, message: "Failed to delete file", severity: "error" });
        } finally {
            setOpenConfirm(false);
            setSelectedId(null);
        }
    };

    // Toggle active/inactive
    const handleToggleActive = async (file) => {
        try {
            const formData = new FormData();
            formData.append("isActive", !file.isActive);

            const res = await updateFile(file._id || file.id, formData);

            const updatedStatus = res?.data?.isActive ?? !file.isActive;

            setFiles((prev) =>
                prev.map((f) =>
                    (f._id || f.id) === (file._id || file.id)
                        ? { ...f, isActive: updatedStatus }
                        : f
                )
            );
            setSnackbar({ open: true, message: "File status updated successfully!", severity: "success" });
        } catch (err) {
            console.error(err);
            setSnackbar({ open: true, message: "Failed to update file status", severity: "error" });
        }
    };

    return (
        <Box sx={{ padding: 3, width: "90%" }}>
            <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 3 }}>
                <Typography variant="h4" fontWeight="bold">
                    Files
                </Typography>
                <Button
                    variant="contained"
                    onClick={() => navigate("/getadminfiles/add", { state: { folderId } })}
                    sx={{
                        backgroundColor: "#F37922",
                        color: "#fff",
                        fontWeight: "bold",
                        borderRadius: 2,
                        textTransform: "none",
                        px: 3,
                        py: 1.2,
                    }}
                >
                    + Add File
                </Button>
            </Box>

            {loading && (
                <Box display="flex" justifyContent="center" alignItems="center" height="200px">
                    <CircularProgress />
                </Box>
            )}

            {error && (
                <Box sx={{ textAlign: "center", mb: 2 }}>
                    <MuiAlert severity="error">{error}</MuiAlert>
                </Box>
            )}

            {!loading && files.length > 0 && (
                <TableContainer component={Paper}>
                    <Table>
                        <TableHead>
                            <TableRow>
                                <TableCell>S.no</TableCell>
                                <TableCell>Name</TableCell>
                                <TableCell>Order</TableCell>
                                <TableCell>Status</TableCell>
                                <TableCell>Actions</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {files.map((file, index) => (
                                <TableRow key={file._id || file.id}>
                                    <TableCell>{index + 1}</TableCell>
                                    <TableCell>{file.name}</TableCell>
                                    <TableCell>{file.order}</TableCell>
                                    <TableCell>
                                        <Chip
                                            label={file.isActive ? "Active" : "Inactive"}
                                            color={file.isActive ? "success" : "error"}
                                            size="small"
                                            onClick={() => handleToggleActive(file)}
                                            sx={{ cursor: "pointer" }}
                                        />
                                    </TableCell>
                                    <TableCell>
                                        <IconButton onClick={(e) => handleMenuOpen(e, file)}>
                                            <MoreVertIcon />
                                        </IconButton>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
            )}

            {!loading && files.length === 0 && !error && (
                <Typography sx={{ textAlign: "center", mt: 3 }}>No files found.</Typography>
            )}

            {/* Menu for Actions */}
            <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={handleMenuClose}>
                <MenuItem
                    onClick={() => {
                        navigate("/getadminfiles/edit", { state: { fileData: selectedFile, folderId } });
                        handleMenuClose();
                    }}
                >
                    Edit
                </MenuItem>
                <MenuItem onClick={() => confirmDelete(selectedFile._id || selectedFile.id)}>Delete</MenuItem>
            </Menu>

            {/* Confirm Delete Dialog */}
            <Dialog open={openConfirm} onClose={() => setOpenConfirm(false)}>
                <DialogTitle>Confirm Delete</DialogTitle>
                <DialogContent>
                    <DialogContentText>
                        Are you sure you want to delete this file? This action cannot be undone.
                    </DialogContentText>
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setOpenConfirm(false)}>Cancel</Button>
                    <Button onClick={handleDelete} color="error" variant="contained">
                        Delete
                    </Button>
                </DialogActions>
            </Dialog>

            {/* Snackbar Notifications */}
            <Snackbar
                open={snackbar.open}
                autoHideDuration={3000}
                onClose={() => setSnackbar({ ...snackbar, open: false })}
                anchorOrigin={{ vertical: "top", horizontal: "right" }}
            >
                <MuiAlert
                    onClose={() => setSnackbar({ ...snackbar, open: false })}
                    severity={snackbar.severity}
                    variant="filled"
                    sx={{ width: "100%" }}
                >
                    {snackbar.message}
                </MuiAlert>
            </Snackbar>
        </Box>
    );
};

export default GetAdminFiles;
