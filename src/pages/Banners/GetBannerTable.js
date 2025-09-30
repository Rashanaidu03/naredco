import React, { useEffect, useState, useContext } from "react";
import {
    Box, Typography, Table, TableHead, TableBody, TableRow, TableCell,
    TableContainer, Paper, Button, CircularProgress, IconButton,
    Menu, MenuItem, Dialog, DialogTitle, DialogContent,
    DialogContentText, DialogActions
} from "@mui/material";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import { useNavigate } from "react-router-dom";
import { getBanners, deleteBanner } from "../../Apis/BannersApi";
import { ToastContext } from "../../utlities/toast";

const GetBannersTable = () => {
    const [banners, setBanners] = useState([]);
    const [loading, setLoading] = useState(true);
    const [anchorEl, setAnchorEl] = useState(null);
    const [selectedBannerId, setSelectedBannerId] = useState(null);
    const [openConfirm, setOpenConfirm] = useState(false);
    const { showSuccess, showError } = useContext(ToastContext);
    const navigate = useNavigate();

    // Fetch banners
    const fetchBanners = async () => {
        try {
            setLoading(true);
            const res = await getBanners();
            setBanners(res.banners || []);
        } catch (err) {
            showError("Failed to fetch banners");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchBanners();
    }, []);

    const handleMenuOpen = (e, id) => {
        setAnchorEl(e.currentTarget);
        setSelectedBannerId(id); // ✅ set selected banner id
    };

    const handleMenuClose = () => {
        setAnchorEl(null);
    };

    const confirmDelete = () => {
        setOpenConfirm(true); // ✅ open dialog without resetting id
        handleMenuClose();
    };

    const handleDelete = async () => {
        try {
            await deleteBanner(selectedBannerId);
            setBanners(prev => prev.filter(b => b.id !== selectedBannerId));
            showSuccess("Banner deleted successfully!");
        } catch (err) {
            showError("Failed to delete banner");
        } finally {
            setOpenConfirm(false);
            setSelectedBannerId(null);
        }
    };

    return (
        <Box sx={{ p: 4 }}>
            <Box sx={{ display: "flex", justifyContent: "space-between", mb: 3 }}>
                <Typography variant="h4" fontWeight="bold">Banners</Typography>
                <Button
                    variant="contained"
                    sx={{ backgroundColor: "#F37922", color: "#fff" }}
                    onClick={() => navigate("/createbanner")}
                >
                    + Add Banner
                </Button>
            </Box>

            {loading ? <CircularProgress /> :
                banners.length === 0 ? <Typography>No banners found.</Typography> :
                    <TableContainer component={Paper}>
                        <Table>
                            <TableHead>
                                <TableRow sx={{ backgroundColor: "#F37922", color: "#fff" }}>
                                    <TableCell>S.No</TableCell>
                                    <TableCell>Image</TableCell>
                                    <TableCell>Actions</TableCell>
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                {banners.map((banner, idx) => (
                                    <TableRow key={banner._id}>
                                        <TableCell>{idx + 1}</TableCell>
                                        <TableCell>
                                            {banner.image && (
                                                <img
                                                    src={banner.image}
                                                    alt="banner"
                                                    style={{ width: 120, height: 60, borderRadius: 8, objectFit: "cover" }}
                                                />
                                            )}
                                        </TableCell>
                                        <TableCell>
                                            <IconButton onClick={(e) => handleMenuOpen(e, banner._id)}>
                                                <MoreVertIcon />
                                            </IconButton>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </TableContainer>
            }

            {/* Menu */}
            <Menu
                anchorEl={anchorEl}
                open={Boolean(anchorEl)}
                onClose={handleMenuClose}
            >
                <MenuItem onClick={confirmDelete}>Delete</MenuItem>
            </Menu>

            {/* Delete confirmation */}
            <Dialog open={openConfirm} onClose={() => setOpenConfirm(false)}>
                <DialogTitle>Confirm Delete</DialogTitle>
                <DialogContent>
                    <DialogContentText>
                        Are you sure you want to delete this banner?
                    </DialogContentText>
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setOpenConfirm(false)}>Cancel</Button>
                    <Button onClick={handleDelete} color="error" variant="contained">Delete</Button>
                </DialogActions>
            </Dialog>
        </Box>
    );
};

export default GetBannersTable;
