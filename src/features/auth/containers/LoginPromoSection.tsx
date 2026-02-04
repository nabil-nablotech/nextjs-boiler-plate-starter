"use client";

import React from "react";
import { Box, Typography } from "@mui/material";
import { styled } from "@mui/material/styles";
import FeaturePill from "../components/FeaturePill";

const PromoContainer = styled(Box)({
  position: "relative",
  width: "100%",
  height: "100%",
  display: "flex",
  flexDirection: "column",
  justifyContent: "space-between",
  padding: "48px",
  backgroundImage: "url('https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800&q=80')",
  backgroundSize: "cover",
  backgroundPosition: "center",
  "&::before": {
    content: '""',
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0, 0, 0, 0.6)",
    backdropFilter: "blur(4px)",
  },
});

const ContentBox = styled(Box)({
  position: "relative",
  zIndex: 1,
  color: "white",
});

const LogoBox = styled(Box)({
  marginBottom: 48,
});

const TitleBox = styled(Box)({
  marginBottom: 24,
});

const DescriptionBox = styled(Box)({
  marginBottom: 32,
  maxWidth: 500,
});

const FeaturesBox = styled(Box)({
  display: "flex",
  flexDirection: "column",
  gap: 12,
});

const VersionBox = styled(Box)({
  position: "relative",
  zIndex: 1,
  color: "white",
  opacity: 0.9,
});

export default function LoginPromoSection() {
  return (
    <PromoContainer>
      <ContentBox>
        <LogoBox>
          <Typography variant="h4" fontWeight={700} sx={{ mb: 1 }}>
            Docdesk
          </Typography>
        </LogoBox>

        <TitleBox>
          <Typography variant="h3" fontWeight={700} sx={{ mb: 2 }}>
            Empowering Academic Excellence
          </Typography>
        </TitleBox>

        <DescriptionBox>
          <Typography variant="body1" sx={{ lineHeight: 1.6, opacity: 0.95 }}>
            Track student engagement, monitor performance, and drive success with
            Docdesk. Built for educators who shape the future.
          </Typography>
        </DescriptionBox>

        <FeaturesBox>
          <FeaturePill label="Real-time Analytics" />
          <FeaturePill label="Early Warning System" />
        </FeaturesBox>
      </ContentBox>

      <VersionBox>
        <Typography variant="caption" sx={{ fontSize: "0.75rem" }}>
          VERSION 1.0.0 - ACADEMIC BUILD
        </Typography>
      </VersionBox>
    </PromoContainer>
  );
}

