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
import { useNavigate } from "react-router-dom";
import { getAllFolders, deleteFolder, toggleFolderActive } from "../../Apis/folderApi";

const GetAdminFolders = () => {
    const [folders, setFolders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [openConfirm, setOpenConfirm] = useState(false);
    const [selectedId, setSelectedId] = useState(null);
    const [snackbar, setSnackbar] = useState({
        open: false,
        message: "",
        severity: "success",
    });

    const [anchorEl, setAnchorEl] = useState(null);
    const [selectedFolder, setSelectedFolder] = useState(null);

    const navigate = useNavigate();

    const fetchFolders = async () => {
        try {
            setLoading(true);
            const response = await getAllFolders();
            setFolders(response?.folders || []);
            setError(null);
        } catch (err) {
            console.error(err);
            setError("Failed to fetch folders.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchFolders();
    }, []);

    const handleMenuOpen = (event, folder) => {
        setAnchorEl(event.currentTarget);
        setSelectedFolder(folder);
    };

    const handleMenuClose = () => {
        setAnchorEl(null);
        setSelectedFolder(null);
    };

    const confirmDelete = (id) => {
        setSelectedId(id);
        setOpenConfirm(true);
        handleMenuClose();
    };

    const handleDelete = async () => {
        try {
            await deleteFolder(selectedId);
            setFolders((prev) => prev.filter((f) => (f._id || f.id) !== selectedId));
            setSnackbar({
                open: true,
                message: "Folder deleted successfully!",
                severity: "success",
            });
        } catch (err) {
            console.error(err);
            setSnackbar({
                open: true,
                message: "Failed to delete folder",
                severity: "error",
            });
        } finally {
            setOpenConfirm(false);
            setSelectedId(null);
        }
    };

    const handleToggleActive = async (folderId) => {
        try {
            const res = await toggleFolderActive(folderId);
            setFolders((prev) =>
                prev.map((f) =>
                    (f._id || f.id) === folderId
                        ? { ...f, isActive: res.folder.isActive }
                        : f
                )
            );
            setSnackbar({
                open: true,
                message: "Folder status updated successfully!",
                severity: "success",
            });
        } catch (err) {
            console.error(err);
            setSnackbar({
                open: true,
                message: "Failed to update folder status",
                severity: "error",
            });
        }
    };

    return (
        <Box sx={{ padding: 3, width: "90%" }}>
            <Box
                sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    mb: 3,
                }}
            >
                <Typography variant="h4" fontWeight="bold">
                    Folders
                </Typography>
                <Button
                    variant="contained"
                    onClick={() => navigate("/getadminfolders/add")}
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
                    + Add Folder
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

            {!loading && folders.length > 0 && (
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
                            {folders.map((folder, index) => (
                                <TableRow key={folder._id || folder.id}>
                                    <TableCell>{index + 1}</TableCell>
                                    <TableCell>{folder.name}</TableCell>
                                    <TableCell>{folder.order}</TableCell>
                                    <TableCell>
                                        <Chip
                                            label={folder.isActive ? "Active" : "Inactive"}
                                            color={folder.isActive ? "success" : "error"}
                                            size="small"
                                            onClick={() => handleToggleActive(folder._id || folder.id)}
                                            sx={{ cursor: "pointer" }}
                                        />
                                    </TableCell>
                                    <TableCell>
                                        <IconButton onClick={(e) => handleMenuOpen(e, folder)}>
                                            <MoreVertIcon />
                                        </IconButton>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
            )}

            {!loading && folders.length === 0 && !error && (
                <Typography sx={{ textAlign: "center", mt: 3 }}>
                    No folders found.
                </Typography>
            )}

            {/* Menu for Actions */}
            <Menu
                anchorEl={anchorEl}
                open={Boolean(anchorEl)}
                onClose={handleMenuClose}
                anchorOrigin={{ vertical: "top", horizontal: "right" }}
                transformOrigin={{ vertical: "top", horizontal: "right" }}
            >
                <MenuItem
                    onClick={() => {
                        navigate("/getadminfolders/edit", {
                            state: { folderData: selectedFolder },
                        });
                        handleMenuClose();
                    }}
                >
                    Edit
                </MenuItem>
                <MenuItem
                    onClick={() => {
                        confirmDelete(selectedFolder._id || selectedFolder.id);
                    }}
                >
                    Delete
                </MenuItem>
                <MenuItem
                    onClick={() => {
                        navigate(`/getadminfiles/${selectedFolder.id || selectedFolder.id}`);
                        handleMenuClose();
                    }}
                >
                    View File
                </MenuItem>

            </Menu>

            {/* Confirm Delete Dialog */}
            <Dialog open={openConfirm} onClose={() => setOpenConfirm(false)}>
                <DialogTitle>Confirm Delete</DialogTitle>
                <DialogContent>
                    <DialogContentText>
                        Are you sure you want to delete this folder? This action cannot be undone.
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

export default GetAdminFolders;
