import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { ClerkProvider } from "@clerk/nextjs";
import { ThemeProvider } from "@gravity-ui/uikit";
import '@gravity-ui/uikit/styles/styles.css';

const inter = Inter({ subsets: ["latin"], variable: '--font-inter' });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: '--font-mono' });

export const metadata: Metadata = {
    title: "Smart Presence | World-Class Attendance",
    description: "Next-Gen AI Face Recognition System",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <ClerkProvider
            appearance={{
                variables: {
                    colorPrimary: '#00f3ff',
                    colorBackground: '#111111',
                    colorText: '#ffffff',
                    colorInputBackground: '#0a0a0a',
                    colorInputText: '#ffffff',
                }
            }}
        >
            <html lang="en">
                <body className={`${inter.variable} ${mono.variable} antialiased dark`}>
                    <ThemeProvider theme="dark">
                        {children}
                    </ThemeProvider>
                </body>
            </html>
        </ClerkProvider>
    );
}
