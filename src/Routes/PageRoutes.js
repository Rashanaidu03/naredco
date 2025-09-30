import React from "react";
import { Route, Routes } from "react-router-dom";
import { Box } from "@mui/material";
// import CreateFolder from "../pages/CreateFolder";
// import GetAdminFolders from "../pages/GetAdminFolders";

import GetAdminFiles from "../pages/File/GetAdminFiles";
import CreateFile from "../pages/File/CreateFile";
import GetAdminFolders from "../pages/Folder/GetAdminFolders";
import CreateFolder from "../pages/Folder/CreateFolder";
import GetAdminUsers from "../pages/users/GetAdminUsers";
import UserForm from "../pages/users/UserForm";
import CreateNewsArticle from "../pages/NewsArticle/CreateNewsArticle";
import GetNewsArticles from "../pages/NewsArticle/GetNewsArticles";
import GetNoticeBoardArticlesTable from "../pages/NoticeBoardArticle/GetNoticeBoardArticlesTable";
import CreateNoticeBoardArticle from "../pages/NoticeBoardArticle/CreateNoticeBoardArticle";
import GetVerifiedEngineersTable from "../pages/VerifiedEngineer/GetVerifiedEngineersTable";
import CreateVerifiedEngineer from "../pages/VerifiedEngineer/CreateVerifiedEngineer";
import GetUsefulLinksTable from "../pages/UsefulLink/GetUsefulLinksTable";
import CreateUsefulLink from "../pages/UsefulLink/CreateUsefulLink";
import GetVendorsTable from "../pages/Vendor/GetVendorsTable";
import CreateVendor from "../pages/Vendor/CreateVendor";
import CreateEvent from "../pages/Event/CreateEvent";
import GetEvents from "../pages/Event/GetEvents";
// import GetPositionsTable from "../pages/Position/GetPositionsTable";
import CreatePosition from "../pages/Position/CreatePosition";
import GetPositionMembersTable from "../pages/positionMember/GetPositionMembersTable";
import CreatePositionMember from "../pages/positionMember/CreatePositionMember";
import GetPositionsTable from "../pages/Position/GetPositionsTable";
import CreateBanner from "../pages/Banners/CreateBanner";
import GetBannerTable from "../pages/Banners/GetBannerTable";
import CreateGallery from "../pages/Gallery/CreateGallery";
import GetGalleryTable from "../pages/Gallery/GetGalleryTable";
import CreateDocument from "../pages/Document/CreateDocument";
import GetDocumentsTable from "../pages/Document/GetDocumentsTable";
// import GetAdminBanners from "../pages/Banners/CreateBanner";
// import CreateBanner from "../pages/Banners/CreateBanner";
// import GetAdminGalleries from "../pages/Gallery/GetAdminGalleries";
// import CreateGallery from "../pages/Gallery/CreateGallery";









const PageRoutes = () => {
  return (
    <Box>
      <Routes>
        {/* Folder Management */}
        <Route path="/getadminfolders" element={<GetAdminFolders />} />
        <Route path="/getadminfolders/add" element={<CreateFolder />} />
        <Route path="/getadminfolders/edit" element={<CreateFolder />} />
        <Route path="/CreateFolder" element={<CreateFolder />} />

        {/* Files */}
        <Route path="/getadminfiles/:folderId" element={<GetAdminFiles />} />
        <Route path="/getadminfiles/add" element={<CreateFile />} />
        <Route path="/getadminfiles/edit" element={<CreateFile />} />
        <Route path="/createfile/:folderId" element={<CreateFile />} />
        <Route path="/getadminfiles" element={<GetAdminFiles />} />

        {/* Users */}
        <Route path="/GetAdminUsers" element={<GetAdminUsers />} />
        <Route path="/userform" element={<UserForm />} />

        {/* NewsArticle */}
        <Route path="/CreateNewsArticle" element={<CreateNewsArticle />} />
        <Route path="/GetNewsArticles" element={<GetNewsArticles />} />

        {/* List all articles */}
        <Route path="/getnoticeboardarticles" element={<GetNoticeBoardArticlesTable />} />
        <Route path="/createnoticeboardarticle" element={<CreateNoticeBoardArticle />} />


        {/* GetVerifiedEngineersTable.js */}
        <Route path="/verifiedengineers" element={<GetVerifiedEngineersTable />} />
        <Route path="/createverifiedengineer" element={<CreateVerifiedEngineer />} />
        <Route path="/editverifiedengineer/:id" element={<CreateVerifiedEngineer />} />

        {/* UsefulLink.js */}
        <Route path="/getusefullinks" element={<GetUsefulLinksTable />} />
        <Route path="/createusefullink" element={<CreateUsefulLink />} />

        {/* Vendors */}
        <Route path="/getvendors" element={<GetVendorsTable />} />
        <Route path="/createvendor" element={<CreateVendor />} />

        {/* Events */}
        <Route path="/getevents" element={<GetEvents />} />
        <Route path="/createevent" element={<CreateEvent />} />

        {/* Position */}
        <Route path="/positions" element={<GetPositionsTable />} />
        <Route path="/createposition" element={<CreatePosition />} />

        {/* position members */}
        <Route path="/getPositionMembers" element={<GetPositionMembersTable />} />
        <Route path="/createPositionMember" element={<CreatePositionMember />} />


        {/* Banner */}
        {/* <Route path="/CreateBanner" element={<CreateBanner />} /> */}
        <Route path="/createBanner" element={<CreateBanner />} />
        <Route path="/getBannerTable" element={<GetBannerTable />} />

        {/* Gallery */}
        {/* <Route path="/CreateGallery" element={<CreateGallery />} /> */}

        <Route path="/getgalleries" element={<GetGalleryTable />} />
        <Route path="/creategallery" element={<CreateGallery />} />
        <Route path="/creategallery/:id" element={<CreateGallery />} />

        {/* Create Document */}
        <Route path="/createdocument" element={<CreateDocument />} />
        <Route path="/GetDocumentsTable" element={<GetDocumentsTable />} />


      </Routes>
    </Box>
  );
};

export default PageRoutes;
