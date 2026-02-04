"use client";

import React from "react";
import { Box } from "@mui/material";
import { styled } from "@mui/material/styles";
import LoginPromoSection from "../containers/LoginPromoSection";
import LoginFormContainer from "../containers/LoginFormContainer";
import { useAuth } from "../hooks/useAuth";

const LoginPageContainer = styled(Box)({
  display: "flex",
  height: "100vh",
  width: "100vw",
  overflow: "hidden",
});

const LeftSection = styled(Box)({
  flex: "1 1 50%",
  display: "flex",
  "@media (max-width: 960px)": {
    display: "none",
  },
});

const RightSection = styled(Box)({
  flex: "1 1 50%",
  display: "flex",
  backgroundColor: "#ffffff",
  overflowY: "auto",
  "@media (max-width: 960px)": {
    flex: "1 1 100%",
  },
});

export default function LoginPage() {
  const { handleLogin, isLoadingLogin } = useAuth();

  return (
    <LoginPageContainer>
      <LeftSection>
        <LoginPromoSection />
      </LeftSection>
      <RightSection>
        <LoginFormContainer
          onSubmit={handleLogin}
          isLoading={isLoadingLogin}
        />
      </RightSection>
    </LoginPageContainer>
  );
}
