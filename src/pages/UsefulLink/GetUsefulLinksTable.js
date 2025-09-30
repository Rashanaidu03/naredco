// src/pages/UsefulLinks/GetUsefulLinksTable.jsx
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
    Dialog,
    DialogTitle,
    DialogContent,
    DialogContentText,
    DialogActions,
    IconButton,
    Menu,
    MenuItem,
    Snackbar,
} from "@mui/material";
import MuiAlert from "@mui/material/Alert";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import { useNavigate } from "react-router-dom";
import { getAllUsefulLinks, deleteUsefulLink } from "../../Apis/usefulLinksApi";

const GetUsefulLinksTable = () => {
    const [links, setLinks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [openConfirm, setOpenConfirm] = useState(false);
    const [selectedId, setSelectedId] = useState(null);
    const [snackbar, setSnackbar] = useState({ open: false, message: "", severity: "success" });
    const [anchorEl, setAnchorEl] = useState(null);
    const [selectedLink, setSelectedLink] = useState(null);

    const navigate = useNavigate();

    const fetchLinks = async () => {
        try {
            setLoading(true);
            const response = await getAllUsefulLinks();
            setLinks(response?.data || []);
            setError(null);
        } catch (err) {
            console.error(err);
            setError("Failed to fetch links.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => { fetchLinks(); }, []);

    const handleMenuOpen = (event, link) => {
        setAnchorEl(event.currentTarget);
        setSelectedLink(link);
    };

    const handleMenuClose = () => {
        setAnchorEl(null);
        setSelectedLink(null);
    };

    const confirmDelete = (id) => {
        setSelectedId(id);
        setOpenConfirm(true);
        handleMenuClose();
    };

    const handleDelete = async () => {
        try {
            await deleteUsefulLink(selectedId);
            setLinks(prev => prev.filter(l => l.id !== selectedId));
            setSnackbar({ open: true, message: "Link deleted successfully!", severity: "success" });
        } catch (err) {
            console.error(err);
            setSnackbar({ open: true, message: "Failed to delete link", severity: "error" });
        } finally {
            setOpenConfirm(false);
            setSelectedId(null);
        }
    };

    return (
        <Box sx={{ padding: 3, width: "95%" }}>
            <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 3 }}>
                <Typography variant="h4" fontWeight="bold">Useful Links</Typography>
                <Button
                    variant="contained"
                    onClick={() => navigate("/createusefullink")}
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
                    + Add Link
                </Button>
            </Box>

            {loading && <Box display="flex" justifyContent="center" alignItems="center" height="200px"><CircularProgress /></Box>}

            {error && <Box sx={{ textAlign: "center", mb: 2 }}><MuiAlert severity="error">{error}</MuiAlert></Box>}

            {!loading && links.length > 0 && (
                <TableContainer component={Paper}>
                    <Table>
                        <TableHead>
                            <TableRow>
                                <TableCell>S.no</TableCell>
                                <TableCell>Name</TableCell>
                                <TableCell>Link</TableCell>
                                <TableCell>Actions</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {links.map((link, index) => (
                                <TableRow key={link.id}>
                                    <TableCell>{index + 1}</TableCell>
                                    <TableCell>{link.name}</TableCell>
                                    <TableCell>
                                        <a href={link.link} target="_blank" rel="noopener noreferrer">{link.link}</a>
                                    </TableCell>
                                    <TableCell>
                                        <IconButton onClick={(e) => handleMenuOpen(e, link)}><MoreVertIcon /></IconButton>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
            )}

            {!loading && links.length === 0 && !error && (
                <Typography sx={{ textAlign: "center", mt: 3 }}>No links found.</Typography>
            )}

            {/* Menu for Edit/Delete */}
            <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={handleMenuClose}>
                <MenuItem onClick={() => { navigate("/createusefullink", { state: { linkData: selectedLink } }); handleMenuClose(); }}>
                    Edit
                </MenuItem>
                <MenuItem onClick={() => confirmDelete(selectedLink?.id)}>Delete</MenuItem>
            </Menu>

            {/* Confirm Delete Dialog */}
            <Dialog open={openConfirm} onClose={() => setOpenConfirm(false)}>
                <DialogTitle>Confirm Delete</DialogTitle>
                <DialogContent>
                    <DialogContentText>Are you sure you want to delete this link? This action cannot be undone.</DialogContentText>
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setOpenConfirm(false)}>Cancel</Button>
                    <Button onClick={handleDelete} color="error" variant="contained">Delete</Button>
                </DialogActions>
            </Dialog>

            {/* Snackbar */}
            <Snackbar open={snackbar.open} autoHideDuration={3000} onClose={() => setSnackbar({ ...snackbar, open: false })} anchorOrigin={{ vertical: "top", horizontal: "right" }}>
                <MuiAlert onClose={() => setSnackbar({ ...snackbar, open: false })} severity={snackbar.severity} variant="filled">{snackbar.message}</MuiAlert>
            </Snackbar>
        </Box>
    );
};

export default GetUsefulLinksTable;
