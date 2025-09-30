




// src/Bars/Sidebar.jsx
import React, { useState } from "react";
import {
    Drawer,
    List,
    ListItem,
    ListItemIcon,
    ListItemText,
    Collapse,
    Box,
    Tooltip,
    Typography,
    IconButton,
} from "@mui/material";
import {
    ChevronLeft,
    ChevronRight,
    ExpandLess,
    ExpandMore,
} from "@mui/icons-material";
import {
    Folder as FolderIcon,
    People as PeopleIcon,
    Article as ArticleIcon,
    Announcement as AnnouncementIcon,
    Engineering as EngineeringIcon,
    Link as LinkIcon,
    Storefront as StorefrontIcon,
} from "@mui/icons-material";
import EventIcon from "@mui/icons-material/Event";
import WorkIcon from "@mui/icons-material/Work";
import GroupIcon from "@mui/icons-material/Group";
import CollectionsIcon from "@mui/icons-material/Collections";
import DescriptionIcon from "@mui/icons-material/Description";
import CampaignIcon from "@mui/icons-material/Campaign";
import WorkspacesIcon from "@mui/icons-material/Workspaces";

import { Building2 } from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";
import PageRoutes from "../Routes/PageRoutes";

const drawerWidth = 260;

const Sidebar = () => {
    const [openSidebar, setOpenSidebar] = useState(true);
    const [expandedItems, setExpandedItems] = useState([]);

    const navigate = useNavigate();
    const location = useLocation();

    const menuItems = [
        { label: "Folder", icon: <FolderIcon />, link: "/getadminfolders" },
        { label: "Users", icon: <PeopleIcon />, link: "/GetAdminUsers" },
        { label: "NewsArticle", icon: <ArticleIcon />, link: "/GetNewsArticles" },
        { label: "BoardArticle", icon: <AnnouncementIcon />, link: "/getnoticeboardarticles" },
        { label: "VerifiedEngineers", icon: <EngineeringIcon />, link: "/verifiedengineers" },
        { label: "UsefulLinks", icon: <LinkIcon />, link: "/getusefullinks" },
        { label: "Vendors", icon: <StorefrontIcon />, link: "/getvendors" },
        { label: "Events", icon: <EventIcon />, link: "/getevents" },
        { label: "Positions", icon: <WorkIcon />, link: "/positions" },
        { label: "PositionsMember", icon: <WorkspacesIcon />, link: "/getPositionMembers" },
        { label: "Banner", icon: <CampaignIcon />, link: "/getBannerTable" },
        { label: "Galleries", icon: <CollectionsIcon />, link: "/getgalleries" },
        { label: "Documents", icon: <DescriptionIcon />, link: "/GetDocumentsTable" },
    ];

    const toggleExpand = (label) => {
        setExpandedItems((prev) =>
            prev.includes(label) ? prev.filter((l) => l !== label) : [...prev, label]
        );
    };

    const renderMenuItem = (item, depth = 0) => {
        const hasChildren = Array.isArray(item.children);
        const isExpanded = expandedItems.includes(item.label);
        const isSelected = item.link && location.pathname === item.link;


        return (
            <React.Fragment key={item.label}>
                <ListItem
                    button
                    onClick={() => {
                        if (hasChildren) toggleExpand(item.label);
                        else if (item.link) navigate(item.link);
                        else if (item.action) item.action();
                    }}
                    selected={isSelected}
                    sx={{
                        pl: 2 + depth * 2,
                        backgroundColor: isSelected ? "#ffffff" : "transparent",
                        "&:hover": {
                            backgroundColor: isSelected ? "#91440dff" : "rgba(0, 0, 0, 0.1)",
                        },
                        borderRadius: "0px",
                        my: 0.5,
                    }}
                >
                    <Tooltip title={!openSidebar ? item.label : ""} placement="right">
                        <ListItemIcon
                            sx={{
                                color: "#130e0eff",
                                minWidth: 40,
                                "& svg": { width: 20, height: 20 },
                            }}
                        >
                            {item.icon}
                        </ListItemIcon>
                    </Tooltip>

                    {openSidebar && (
                        <ListItemText
                            primary={item.label}
                            primaryTypographyProps={{
                                color: "#0e0707ff",
                                fontSize: depth === 0 ? "1rem" : "0.9rem",
                                fontWeight: depth === 0 ? 600 : 400,
                            }}
                        />
                    )}

                    {hasChildren && openSidebar && (
                        <Box sx={{ color: "#fff" }}>
                            {isExpanded ? <ExpandLess /> : <ExpandMore />}
                        </Box>
                    )}
                </ListItem>

                {hasChildren && (
                    <Collapse in={isExpanded} timeout="auto" unmountOnExit>
                        {item.children.map((child) => renderMenuItem(child, depth + 1))}
                    </Collapse>
                )}
            </React.Fragment>
        );
    };

    return (
        <Box sx={{ display: "flex" }}>
            {/* Sidebar */}
            <Drawer
                variant="permanent"
                open={openSidebar}
                sx={{
                    width: openSidebar ? drawerWidth : 80,
                    flexShrink: 0,
                    "& .MuiDrawer-paper": {
                        width: openSidebar ? drawerWidth : 80,
                        boxSizing: "border-box",
                        backgroundColor: "#F37922",
                        color: "#212121",
                        overflow: "hidden",
                    },
                }}
            >
                {/* Header */}
                <Box
                    sx={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: openSidebar ? "space-between" : "center",
                        p: 2,
                        bgcolor: "#F37922",
                        borderBottom: "1px solid #333",
                    }}
                >
                    {openSidebar ? (
                        <Typography variant="h6" fontWeight="bold" color="#fff">
                            Naredco
                        </Typography>
                    ) : (
                        <Building2 size={18} />
                    )}

                    <IconButton
                        onClick={() => setOpenSidebar(!openSidebar)}
                        sx={{ color: "#fff" }}
                    >
                        {openSidebar ? <ChevronLeft /> : <ChevronRight />}
                    </IconButton>
                </Box>

                {/* Menu */}
                <List
                    disablePadding
                    sx={{ overflowY: "auto", flexGrow: 1, cursor: "pointer", color: "#fff" }}
                >
                    {menuItems.map((item) => renderMenuItem(item))}
                </List>
            </Drawer>

            {/* Main Content */}
            <Box
                component="main"
                sx={{
                    flexGrow: 1,
                    width: "100%",
                    transition: "margin 0.3s",
                    padding: "10px 5px 0px 10px",
                }}
            >
                <PageRoutes />
            </Box>
        </Box>
    );
};

export default Sidebar;

