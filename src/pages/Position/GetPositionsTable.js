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
  Snackbar,
  Menu,
  MenuItem,
  IconButton,
} from "@mui/material";
import MuiAlert from "@mui/material/Alert";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import { useNavigate } from "react-router-dom";
import { getAllPositions , deletePosition} from "../../Apis/positionsApi";

const GetPositionsTable = () => {
  const [positions, setPositions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [openConfirm, setOpenConfirm] = useState(false);
  const [selectedId, setSelectedId] = useState(null);
  const [snackbar, setSnackbar] = useState({ open: false, message: "", severity: "success" });

  const [anchorEl, setAnchorEl] = useState(null);
  const [selectedPosition, setSelectedPosition] = useState(null);

  const navigate = useNavigate();

  const fetchPositions = async () => {
    try {
      setLoading(true);
      const response = await getAllPositions();
      setPositions(response?.data || []);
      setError(null);
    } catch (err) {
      console.error(err);
      setError("Failed to fetch positions.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPositions();
  }, []);

  const handleMenuOpen = (event, position) => {
    setAnchorEl(event.currentTarget);
    setSelectedPosition(position);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
    setSelectedPosition(null);
  };

  const confirmDelete = (id) => {
    setSelectedId(id);
    setOpenConfirm(true);
    handleMenuClose();
  };

  const handleDelete = async () => {
    try {
      await deletePosition(selectedId);
      setPositions((prev) => prev.filter((p) => p.id !== selectedId));
      setSnackbar({ open: true, message: "Position deleted successfully!", severity: "success" });
    } catch (err) {
      console.error(err);
      setSnackbar({ open: true, message: "Failed to delete position", severity: "error" });
    } finally {
      setOpenConfirm(false);
      setSelectedId(null);
    }
  };

  return (
    <Box sx={{ padding: 3, width: "95%" }}>
      <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 3 }}>
        <Typography variant="h4" fontWeight="bold">Positions</Typography>
        <Button
          variant="contained"
          onClick={() => navigate("/createposition")}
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
          + Add Position
        </Button>
      </Box>

      {loading && <Box display="flex" justifyContent="center" alignItems="center" height="200px"><CircularProgress /></Box>}
      {error && <Box sx={{ textAlign: "center", mb: 2 }}><MuiAlert severity="error">{error}</MuiAlert></Box>}

      {!loading && positions.length > 0 && (
        <TableContainer component={Paper}>
          <Table>
            <TableHead>
              <TableRow sx={{ backgroundColor: "#F37922", color: "#ffffffff" }}>
                <TableCell>S.no</TableCell>
                <TableCell>Name</TableCell>
                <TableCell>Type</TableCell>
                <TableCell>Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {positions.map((position, index) => (
                <TableRow key={position.id}>
                  <TableCell>{index + 1}</TableCell>
                  <TableCell>{position.name}</TableCell>
                  <TableCell>{position.type}</TableCell>
                  <TableCell>
                    <IconButton onClick={(e) => handleMenuOpen(e, position)}><MoreVertIcon /></IconButton>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}

      {!loading && positions.length === 0 && !error && <Typography sx={{ textAlign: "center", mt: 3 }}>No positions found.</Typography>}

      {/* Menu Actions */}
      <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={handleMenuClose}>
        <MenuItem onClick={() => { navigate("/createposition", { state: { positionData: selectedPosition } }); handleMenuClose(); }}>Edit</MenuItem>
        <MenuItem onClick={() => confirmDelete(selectedPosition?.id)}>Delete</MenuItem>
      </Menu>

      {/* Confirm Delete */}
      <Dialog open={openConfirm} onClose={() => setOpenConfirm(false)}>
        <DialogTitle>Confirm Delete</DialogTitle>
        <DialogContent>
          <DialogContentText>Are you sure you want to delete this position? This action cannot be undone.</DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenConfirm(false)}>Cancel</Button>
          <Button onClick={handleDelete} color="error" variant="contained">Delete</Button>
        </DialogActions>
      </Dialog>

      {/* Snackbar */}
      <Snackbar open={snackbar.open} autoHideDuration={3000} onClose={() => setSnackbar({ ...snackbar, open: false })} anchorOrigin={{ vertical: "top", horizontal: "right" }}>
        <MuiAlert onClose={() => setSnackbar({ ...snackbar, open: false })} severity={snackbar.severity} variant="filled" sx={{ width: "100%" }}>
          {snackbar.message}
        </MuiAlert>
      </Snackbar>
    </Box>
  );
};

export default GetPositionsTable;
