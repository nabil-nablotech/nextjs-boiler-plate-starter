import type { Metadata } from "next";
import localFont from "next/font/local";
import { PublicEnvScript } from 'next-runtime-env';
import { ThemeProvider } from "@shared/theme";
import { ReduxProvider } from "@shared/store";
import "./globals.css";
import { AppApolloProvider } from "../shared/base";
import { AuthLayout } from "../features/auth";
import { SnackbarProvider } from "../shared/components";


const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

export const metadata: Metadata = {
  title: "Docdesk",
  description: "Docdesk",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <PublicEnvScript />
      </head>
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <ReduxProvider>
          <AppApolloProvider>
            <ThemeProvider>
              <AuthLayout>
                <SnackbarProvider>
                  {children}
                </SnackbarProvider>
              </AuthLayout>
            </ThemeProvider>
          </AppApolloProvider>
        </ReduxProvider>
      </body>
    </html>
  );
}
