"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Drawer,
  Box,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Divider,
  Typography,
  Avatar,
  Paper,
} from "@mui/material";
import { styled } from "@mui/material/styles";
import {
  LayoutDashboard,
  Users,
  UsersRound,
  FileText,
  Clock,
  Settings,
  GraduationCap,
  User as UserIcon,
} from "lucide-react";
import { User } from "@/src/domain/models";

interface NavItem {
  label: string;
  href: string;
  icon: React.ReactNode;
}

const navItems: NavItem[] = [
  {
    label: "Dashboard",
    href: "/",
    icon: <LayoutDashboard size={20} />,
  },
  {
    label: "Students",
    href: "/students",
    icon: <Users size={20} />,
  },
  {
    label: "Groups",
    href: "/groups",
    icon: <UsersRound size={20} />,
  },
  {
    label: "Assignments",
    href: "/assignments",
    icon: <FileText size={20} />,
  },
  {
    label: "Meetings",
    href: "/meetings",
    icon: <Clock size={20} />,
  },
  {
    label: "Settings",
    href: "/settings",
    icon: <Settings size={20} />,
  },
];

const StyledDrawer = styled(Drawer)({
  width: 256,
  flexShrink: 0,
  "& .MuiDrawer-paper": {
    width: 256,
    boxSizing: "border-box",
    borderRight: "1px solid #e5e7eb",
  },
});

const LogoBox = styled(Box)({
  display: "flex",
  alignItems: "center",
  gap: 12,
  padding: 24,
});

const LogoIcon = styled(Box)(({ theme }) => ({
  width: 32,
  height: 32,
  backgroundColor: theme.palette.primary.main,
  borderRadius: 8,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  "& svg": {
    width: 20,
    height: 20,
  },
}));

const UserProfileBox = styled(Paper)(({ theme }) => ({
  margin: 16,
  padding: 12,
  display: "flex",
  alignItems: "center",
  gap: 12,
  cursor: "pointer",
  "&:hover": {
    backgroundColor: theme.palette.grey[50],
  },
}));

interface SidebarProps {
  user?: User | null;
}

export default function Sidebar({ user }: SidebarProps) {
  const pathname = usePathname();

  return (
    <StyledDrawer variant="permanent" anchor="left">
      {/* Logo Section */}
      <LogoBox>
        <LogoIcon>
          <GraduationCap size={20} color="white" />
        </LogoIcon>
        <Box>
          <Typography variant="body2" fontWeight={600} color="text.primary">
            Docdesk
          </Typography>
          <Typography variant="caption" color="text.secondary">
            v1.0.0 Professional
          </Typography>
        </Box>
      </LogoBox>

      <Divider />

      {/* Navigation Menu */}
      <Box sx={{ flex: 1, overflow: "auto", py: 2 }}>
        <List>
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <ListItem key={item.href} disablePadding sx={{ px: 2, mb: 0.5 }}>
                <ListItemButton
                  component={Link}
                  href={item.href}
                  sx={{
                    borderRadius: 2,
                    backgroundColor: isActive ? "#f0fdfa" : "transparent",
                    color: isActive ? "primary.main" : "text.primary",
                    "&:hover": {
                      backgroundColor: isActive ? "#f0fdfa" : "grey.50",
                    },
                  }}
                >
                  <ListItemIcon
                    sx={{
                      minWidth: 40,
                      color: isActive ? "primary.main" : "text.secondary",
                    }}
                  >
                    {item.icon}
                  </ListItemIcon>
                  <ListItemText
                    primary={item.label}
                    primaryTypographyProps={{
                      fontWeight: isActive ? 500 : 400,
                    }}
                  />
                </ListItemButton>
              </ListItem>
            );
          })}
        </List>
      </Box>

      <Divider />

      {/* User Profile Section */}
      <UserProfileBox elevation={0}>
        <Avatar sx={{ width: 40, height: 40, bgcolor: "grey.300" }}>
          <UserIcon size={24} color="#9CA3AF" />
        </Avatar>
        <Box sx={{ flex: 1, minWidth: 0 }}>
          <Typography variant="body2" fontWeight={600} noWrap>
            {user?.username}
          </Typography>
          <Typography variant="caption" color="text.secondary" noWrap>
            {user?.role?.name}
          </Typography>
        </Box>
      </UserProfileBox>
    </StyledDrawer>
  );
}
