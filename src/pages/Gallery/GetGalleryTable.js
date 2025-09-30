import React, { useEffect, useState, useContext } from "react";
import {
    Box,
    Typography,
    Table,
    TableHead,
    TableBody,
    TableRow,
    TableCell,
    TableContainer,
    Paper,
    Button,
    CircularProgress,
    IconButton,
    Menu,
    MenuItem,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogContentText,
    DialogActions,
} from "@mui/material";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import { useNavigate } from "react-router-dom";
import { ToastContext } from "../../utlities/toast";
import { getGalleries, deleteGallery } from "../../Apis/GalleryApi";

const GetGalleryTable = () => {
    const [galleries, setGalleries] = useState([]);
    const [loading, setLoading] = useState(true);
    const [anchorEl, setAnchorEl] = useState(null);
    const [selectedGallery, setSelectedGallery] = useState(null);
    const [openConfirm, setOpenConfirm] = useState(false);
    const [selectedId, setSelectedId] = useState(null);

    const { showSuccess, showError } = useContext(ToastContext);
    const navigate = useNavigate();

    const fetchGalleries = async () => {
        try {
            setLoading(true);
            const res = await getGalleries();
            setGalleries(res.galleries || []);
        } catch (err) {
            showError("Failed to fetch galleries");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchGalleries();
    }, []);

    const handleMenuOpen = (e, gallery) => {
        setAnchorEl(e.currentTarget);
        setSelectedGallery(gallery);
    };

    const handleMenuClose = () => {
        setAnchorEl(null);
        setSelectedGallery(null);
    };

    const confirmDelete = (id) => {
        setSelectedId(id);
        setOpenConfirm(true);
        handleMenuClose();
    };

    const handleDelete = async () => {
        try {
            await deleteGallery(selectedId);
            setGalleries((prev) => prev.filter((g) => g.id !== selectedId));
            showSuccess("Gallery deleted successfully!");
        } catch (err) {
            showError("Failed to delete gallery");
        } finally {
            setOpenConfirm(false);
            setSelectedId(null);
        }
    };

    return (
        <Box sx={{ p: 4 }}>
            <Box sx={{ display: "flex", justifyContent: "space-between", mb: 3 }}>
                <Typography variant="h4" fontWeight="bold">
                    Galleries
                </Typography>
                <Button
                    variant="contained"
                    sx={{
                        backgroundColor: "#F37922",
                        color: "#fff",
                        fontWeight: "bold",
                        borderRadius: 2,
                        textTransform: "none",
                        px: 3,
                        py: 1.2,
                    }}
                    onClick={() => navigate("/creategallery")}
                >
                    + Add Gallery
                </Button>
            </Box>

            {loading ? (
                <CircularProgress />
            ) : galleries.length === 0 ? (
                <Typography>No galleries found.</Typography>
            ) : (
                <TableContainer component={Paper}>
                    <Table>
                        <TableHead>
                            <TableRow sx={{ backgroundColor: "#F37922", color: "#fff" }}>
                                <TableCell>S.No</TableCell>
                                <TableCell>Cover Picture</TableCell>
                                <TableCell>Name</TableCell>
                                <TableCell>Date</TableCell>
                                <TableCell>Actions</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {galleries.map((gallery, idx) => (
                                <TableRow key={gallery.id}>
                                    <TableCell>{idx + 1}</TableCell>
                                    <TableCell>
                                        {gallery.coverPicture && (
                                            <img
                                                src={gallery.coverPicture}
                                                alt={gallery.name}
                                                style={{
                                                    width: 50,
                                                    height: 50,
                                                    borderRadius: 8,
                                                    objectFit: "cover",
                                                }}
                                            />
                                        )}
                                    </TableCell>
                                    <TableCell>{gallery.name}</TableCell>
                                    <TableCell>
                                        {gallery.date
                                            ? new Date(gallery.date).toLocaleDateString()
                                            : "-"}
                                    </TableCell>
                                    <TableCell>
                                        <IconButton onClick={(e) => handleMenuOpen(e, gallery)}>
                                            <MoreVertIcon />
                                        </IconButton>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
            )}

            {/* Actions Menu */}
            <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={handleMenuClose}>
                <MenuItem
                    onClick={() => {
                        navigate("/creategallery", { state: { galleryData: selectedGallery } });
                        handleMenuClose();
                    }}
                >
                    Edit
                </MenuItem>
                <MenuItem onClick={() => confirmDelete(selectedGallery?.id)}>Delete</MenuItem>
            </Menu>

            {/* Confirm Delete Dialog */}
            <Dialog open={openConfirm} onClose={() => setOpenConfirm(false)}>
                <DialogTitle>Confirm Delete</DialogTitle>
                <DialogContent>
                    <DialogContentText>
                        Are you sure you want to delete this gallery?
                    </DialogContentText>
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setOpenConfirm(false)}>Cancel</Button>
                    <Button onClick={handleDelete} color="error" variant="contained">
                        Delete
                    </Button>
                </DialogActions>
            </Dialog>
        </Box>
    );
};

export default GetGalleryTable;
