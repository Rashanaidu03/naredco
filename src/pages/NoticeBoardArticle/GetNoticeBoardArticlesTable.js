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
import {
    getAllNoticeBoardArticles,
    deleteNoticeBoardArticle,
} from "../../Apis/noticeBoardApi";

const GetNoticeBoardArticlesTable = () => {
    const [articles, setArticles] = useState([]);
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
    const [selectedArticle, setSelectedArticle] = useState(null);

    const navigate = useNavigate();

    const fetchArticles = async () => {
        try {
            setLoading(true);
            const response = await getAllNoticeBoardArticles();
            setArticles(response?.data || []);
            setError(null);
        } catch (err) {
            console.error(err);
            setError("Failed to fetch articles.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchArticles();
    }, []);

    const handleMenuOpen = (event, article) => {
        setAnchorEl(event.currentTarget);
        setSelectedArticle(article);
    };

    const handleMenuClose = () => {
        setAnchorEl(null);
        setSelectedArticle(null);
    };

    const confirmDelete = (id) => {
        setSelectedId(id);
        setOpenConfirm(true);
        handleMenuClose();
    };

    const handleDelete = async () => {
        try {
            await deleteNoticeBoardArticle(selectedId);
            setArticles((prev) => prev.filter((a) => a.id !== selectedId));
            setSnackbar({
                open: true,
                message: "Article deleted successfully!",
                severity: "success",
            });
        } catch (err) {
            console.error(err);
            setSnackbar({
                open: true,
                message: "Failed to delete article",
                severity: "error",
            });
        } finally {
            setOpenConfirm(false);
            setSelectedId(null);
        }
    };

    return (
        <Box sx={{ padding: 3, width: "95%" }}>
            <Box
                sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    mb: 3,
                }}
            >
                <Typography variant="h4" fontWeight="bold">
                    NoticeBoard Articles
                </Typography>
                <Button
                    variant="contained"
                    onClick={() => navigate("/createnoticeboardarticle")}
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
                    + Add BoardArticle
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

            {!loading && articles.length > 0 && (
                <TableContainer component={Paper}>
                    <Table>
                        <TableHead>
                            <TableRow>
                                <TableCell>S.no</TableCell>
                                <TableCell>Heading</TableCell>
                                <TableCell>Trending</TableCell>
                                <TableCell>Actions</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {articles.map((article, index) => (
                                <TableRow key={article.id}>
                                    <TableCell>{index + 1}</TableCell>
                                    <TableCell>{article.heading}</TableCell>
                                    <TableCell>
                                        <Chip
                                            label={article.isTrending ? "Trending" : "Normal"}
                                            color={article.isTrending ? "warning" : "default"}
                                            size="small"
                                        />
                                    </TableCell>
                                    <TableCell>
                                        <IconButton onClick={(e) => handleMenuOpen(e, article)}>
                                            <MoreVertIcon />
                                        </IconButton>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
            )}

            {!loading && articles.length === 0 && !error && (
                <Typography sx={{ textAlign: "center", mt: 3 }}>
                    No articles found.
                </Typography>
            )}

            {/* Menu */}
            <Menu
                anchorEl={anchorEl}
                open={Boolean(anchorEl)}
                onClose={handleMenuClose}
                anchorOrigin={{ vertical: "top", horizontal: "right" }}
                transformOrigin={{ vertical: "top", horizontal: "right" }}
            >
                <MenuItem
                    onClick={() => {
                        navigate("/createnoticeboardarticle", {
                            state: { articleData: selectedArticle },
                        });
                        handleMenuClose();
                    }}
                >
                    Edit
                </MenuItem>
                <MenuItem
                    onClick={() => confirmDelete(selectedArticle?.id)}
                >
                    Delete
                </MenuItem>
            </Menu>

            {/* Delete Confirmation */}
            <Dialog open={openConfirm} onClose={() => setOpenConfirm(false)}>
                <DialogTitle>Confirm Delete</DialogTitle>
                <DialogContent>
                    <DialogContentText>
                        Are you sure you want to delete this article? This action cannot be undone.
                    </DialogContentText>
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setOpenConfirm(false)}>Cancel</Button>
                    <Button onClick={handleDelete} color="error" variant="contained">
                        Delete
                    </Button>
                </DialogActions>
            </Dialog>

            {/* Snackbar */}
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

export default GetNoticeBoardArticlesTable;
