"use client";

import React from "react";
import { Box } from "@mui/material";
import Sidebar from "./Sidebar";
import Header from "./Header";
import { useAuth } from "@/src/features/auth";

interface AppLayoutProps {
  children: React.ReactNode;
}

export default function AppLayout({ children }: AppLayoutProps) {

  const { loggedUser, logout } = useAuth();
  return (
    
      <Box sx={{ display: "flex", height: "100vh", bgcolor: "background.default" }}>
        {/* Sidebar */}
        <Sidebar user={loggedUser} />

        {/* Main Content Area */}
        <Box sx={{ flex: 1, display: "flex", flexDirection: "column" }}>
          {/* Header */}
          <Header user={loggedUser} logout={logout} />

          {/* Page Content */}
          <Box
            component="main"
            sx={{
              flex: 1,
              overflow: "auto",
              p: 3,
            }}
          >
            <div className="space-y-6">
              {/* Placeholder content - will be replaced with dashboard widgets later */}
              <div className="text-gray-500 text-center py-12">
                {children}
              </div>
            </div>
          </Box>
        </Box>
      </Box>
  );
}
