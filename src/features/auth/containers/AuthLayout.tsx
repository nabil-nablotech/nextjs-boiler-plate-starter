"use client";

import React, { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "../hooks/useAuth";
import { AppLayout } from "@/src/shared/components";

interface AuthLayoutProps {
    children: React.ReactNode;
}

export default function AuthLayout({ children }: AuthLayoutProps) {
    const { isLoggedIn } = useAuth();
    const pathname = usePathname();
    const router = useRouter();

    useEffect(() => {
        // If user is logged in and on login page, redirect to home
        if (isLoggedIn && pathname === "/login") {
            router.push("/");
        }
        // If user is not logged in and not on login page, redirect to login
        else if (!isLoggedIn && pathname !== "/login") {
            router.push("/login");
        }
    }, [isLoggedIn, pathname, router]);

    // Don't render children if redirecting
    if (!isLoggedIn && pathname !== "/login") {
        return null;
    }

    return (
        <>
            {isLoggedIn ? (
                <AppLayout>
                    {children}
                </AppLayout >
            ) : (
                <>{children}</>
            )}
        </>
    );
}
