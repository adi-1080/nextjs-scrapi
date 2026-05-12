import "./globals.css";

import { AuthProvider } from "@/store/AuthContext";

export const metadata = {
    title: "Todo App",
};

export default function RootLayout({children}) {
    return (
        <html lang="en">
            <body>
                <AuthProvider>
                    {children}
                </AuthProvider>
            </body>
        </html>
    );
}
