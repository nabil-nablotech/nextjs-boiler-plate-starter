"use client";

import React from "react";
import { Box, Link } from "@mui/material";
import { styled } from "@mui/material/styles";

const StyledFooter = styled(Box)({
  display: "flex",
  gap: 16,
  justifyContent: "center",
});

const StyledLink = styled(Link)(({ theme }) => ({
  color: theme.palette.text.secondary,
  fontSize: "0.75rem",
  textDecoration: "none",
  "&:hover": {
    color: theme.palette.text.primary,
    textDecoration: "underline",
  },
}));

export default function FooterLinks() {
  return (
    <StyledFooter>
      <StyledLink href="/support" variant="body2">
        SUPPORT CENTER
      </StyledLink>
      <StyledLink href="/privacy" variant="body2">
        PRIVACY POLICY
      </StyledLink>
      <StyledLink href="/terms" variant="body2">
        TERMS OF SERVICE
      </StyledLink>
    </StyledFooter>
  );
}

