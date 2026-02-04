"use client";

import React from "react";
import { Box, Typography } from "@mui/material";
import { styled } from "@mui/material/styles";
import { CircleCheck } from "lucide-react";

const StyledPill = styled(Box)({
  display: "inline-flex",
  alignItems: "center",
  gap: 8,
  padding: "8px 16px",
  backgroundColor: "rgba(255, 255, 255, 0.1)",
  borderRadius: 24,
  border: "1px solid rgba(255, 255, 255, 0.2)",
  backdropFilter: "blur(10px)",
});

interface FeaturePillProps {
  label: string;
}

export default function FeaturePill({ label }: FeaturePillProps) {
  return (
    <StyledPill>
      <CircleCheck size={18} color="white" />
      <Typography variant="body2" sx={{ color: "white", fontWeight: 500 }}>
        {label}
      </Typography>
    </StyledPill>
  );
}

