"use client";

import React, { useState } from "react";
import {
  AppBar,
  Toolbar,
  TextField,
  InputAdornment,
  Button,
  IconButton,
  Avatar,
  Box,
  MenuItem,
  ListItemIcon,
  Menu,
} from "@mui/material";
import { styled } from "@mui/material/styles";
import { Search, Bell, HelpCircle, User as UserIcon, LogOut } from "lucide-react";
import { User } from "@/src/domain/models";

const StyledAppBar = styled(AppBar)({
  backgroundColor: "#ffffff",
  color: "#111827",
  borderBottom: "1px solid #e5e7eb",
  boxShadow: "none",
  position: "sticky",
});

const SearchTextField = styled(TextField)({
  maxWidth: 600,
  "& .MuiOutlinedInput-root": {
    backgroundColor: "#ffffff",
    "& fieldset": {
      borderColor: "#d1d5db",
    },
    "&:hover fieldset": {
      borderColor: "#9ca3af",
    },
    "&.Mui-focused fieldset": {
      borderColor: "#14b8a6",
    },
  },
});

const TermButton = styled(Button)(({ theme }) => ({
  backgroundColor: theme.palette.primary.main,
  color: "#ffffff",
  borderRadius: 24,
  padding: "8px 16px",
  textTransform: "none",
  fontWeight: 500,
  "&:hover": {
    backgroundColor: theme.palette.primary.dark,
  },
}));

interface HeaderProps {
  user?: User | null;
  logout: () => void;
}

export default function Header({ logout }: HeaderProps) {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);
  const handleClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };

  return (
    <StyledAppBar>
      <Toolbar sx={{ gap: 3, px: 3, justifyContent: "space-between" }}>
        {/* Search Bar */}
        <Box sx={{ flex: 1, maxWidth: 600 }}>
          <SearchTextField
            fullWidth
            placeholder="Search students, assignments, or records..."
            size="small"
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <Search size={20} />
                </InputAdornment>
              ),
            }}
          />
        </Box>

        {/* Right Section */}
        <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
          {/* Term Display */}
          <TermButton>SPRING 2024</TermButton>

          {/* Notification Icon */}
          <IconButton
            sx={{
              color: "text.secondary",
              "&:hover": {
                backgroundColor: "grey.100",
                color: "text.primary",
              },
            }}
          >
            <Bell size={20} />
          </IconButton>

          {/* Help Icon */}
          <IconButton
            sx={{
              color: "text.secondary",
              "&:hover": {
                backgroundColor: "grey.100",
                color: "text.primary",
              },
            }}
          >
            <HelpCircle size={20} />
          </IconButton>

          {/* User Profile Dropdown */}
          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <IconButton
              onClick={handleClick}
              size="small"
              sx={{ ml: 2 }}
              aria-controls={open ? 'account-menu' : undefined}
              aria-haspopup="true"
              aria-expanded={open ? 'true' : undefined}
            >
              <Avatar sx={{ width: 32, height: 32, bgcolor: "grey.300" }}>
                <UserIcon size={20} color="#9CA3AF" />
              </Avatar>
            </IconButton>
            <Menu
              anchorEl={anchorEl}
              id="account-menu"
              open={open}
              onClose={handleClose}
              onClick={handleClose}
              slotProps={{
                paper: {
                  elevation: 0,
                  sx: {
                    overflow: 'visible',
                    filter: 'drop-shadow(0px 2px 8px rgba(0,0,0,0.32))',
                    mt: 1.5,
                    '& .MuiAvatar-root': {
                      width: 32,
                      height: 32,
                      ml: -0.5,
                      mr: 1,
                    },
                    '&::before': {
                      content: '""',
                      display: 'block',
                      position: 'absolute',
                      top: 0,
                      right: 14,
                      width: 10,
                      height: 10,
                      bgcolor: 'background.paper',
                      transform: 'translateY(-50%) rotate(45deg)',
                      zIndex: 0,
                    },
                  },
                },
              }}
              transformOrigin={{ horizontal: 'right', vertical: 'top' }}
              anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
            >

              <MenuItem onClick={logout}>
                <ListItemIcon>
                  <LogOut size={20} />
                </ListItemIcon>
                Logout
              </MenuItem>
            </Menu>


          </Box>
        </Box>
      </Toolbar>
    </StyledAppBar>
  );
}
