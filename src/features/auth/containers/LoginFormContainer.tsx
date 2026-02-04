"use client";

import React, { useState } from "react";
import {
    Box,
    Typography,
    TextField,
    Button,
    Link,
} from "@mui/material";
import { styled } from "@mui/material/styles";
import PasswordInput from "../components/PasswordInput";
import FooterLinks from "../components/FooterLinks";

const FormContainer = styled(Box)({
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    padding: "48px",
    maxWidth: 480,
    margin: "0 auto",
    height: "100%",
});

const TitleBox = styled(Box)({
    marginBottom: 8,
});

const WelcomeBox = styled(Box)({
    marginBottom: 32,
});

const FormBox = styled(Box)({
    display: "flex",
    flexDirection: "column",
    gap: 24,
    marginBottom: 24,
});

const ForgotPasswordLink = styled(Link)(({ theme }) => ({
    color: theme.palette.text.secondary,
    fontSize: "0.875rem",
    textDecoration: "none",
    "&:hover": {
        color: theme.palette.primary.main,
        textDecoration: "underline",
    },
}));

const LoginButton = styled(Button)(({ theme }) => ({
    backgroundColor: theme.palette.primary.main,
    color: "white",
    padding: "14px",
    textTransform: "none",
    fontWeight: 600,
    fontSize: "1rem",
    "&:hover": {
        backgroundColor: theme.palette.primary.dark,
    },
}));

const RequestAccessBox = styled(Box)({
    textAlign: "center",
    marginBottom: 48,
});

const RequestAccessLink = styled(Link)(({ theme }) => ({
    color: theme.palette.primary.main,
    textDecoration: "none",
    fontWeight: 500,
    "&:hover": {
        textDecoration: "underline",
    },
}));

interface LoginFormContainerProps {
    onSubmit: (username: string, password: string) => void;
    isLoading?: boolean;
}

export default function LoginFormContainer({
    onSubmit,
    isLoading = false,
}: LoginFormContainerProps) {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [errors, setErrors] = useState<{ username?: string; password?: string }>(
        {}
    );

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const newErrors: { username?: string; password?: string } = {};

        if (!username) {
            newErrors.username = "Username is required";
        } else if (username.trim().length < 3) {
            newErrors.username = "Username must be at least 3 characters";
        }

        if (!password) {
            newErrors.password = "Password is required";
        }

        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            return;
        }

        setErrors({});
        onSubmit(username, password);
    };

    return (
        <FormContainer>
            <TitleBox>
                <Typography variant="h4" fontWeight={700} color="text.primary">
                    Login Portal
                </Typography>
            </TitleBox>

            <WelcomeBox>
                <Typography variant="body1" color="text.secondary">
                    Welcome back. Please enter your credentials to access your dashboard.
                </Typography>
            </WelcomeBox>

            <form onSubmit={handleSubmit}>
                <FormBox>
                    <TextField
                        fullWidth
                        label="Username"
                        type="text"
                        value={username}
                        onChange={(e) => {
                            setUsername(e.target.value);
                            if (errors.username) setErrors({ ...errors, username: undefined });
                        }}
                        placeholder="Enter your username"
                        error={!!errors.username}
                        helperText={errors.username}
                        required
                    />

                    <Box>
                        <Box
                            sx={{
                                display: "flex",
                                justifyContent: "space-between",
                                alignItems: "center",
                                mb: 1,
                            }}
                        >
                            <Typography
                                variant="body2"
                                component="label"
                                htmlFor="password"
                                sx={{ fontWeight: 500 }}
                            >
                                Password
                            </Typography>
                            <ForgotPasswordLink href="/forgot-password">
                                Forgot password?
                            </ForgotPasswordLink>
                        </Box>
                        <PasswordInput
                            label=""
                            value={password}
                            onChange={(value) => {
                                setPassword(value);
                                if (errors.password) setErrors({ ...errors, password: undefined });
                            }}
                            error={!!errors.password}
                            helperText={errors.password}
                            placeholder="Enter your password"
                        />
                    </Box>

                    <LoginButton type="submit" fullWidth disabled={isLoading}>
                        {isLoading ? "Logging in..." : "Login to Dashboard"}
                    </LoginButton>
                </FormBox>
            </form>

            <RequestAccessBox>
                <Typography variant="body2" color="text.secondary">
                    New to Docdesk?{" "}
                    <RequestAccessLink href="/request-access">
                        Request faculty access
                    </RequestAccessLink>
                </Typography>
            </RequestAccessBox>

            <FooterLinks />
        </FormContainer>
    );
}

