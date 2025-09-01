import localFont from "next/font/local";
import "./globals.css";
import Navbar from "@/components/Navbar";






export const metadata = {
  title: "BitTree - Your favorite link sharing site",
  description: "We brought a revolution in link sharing",
};

export default function RootLayout({ children }) {





  return (
    <html lang="en">
      <body
        className={`antialiased`}
      >
        <Navbar/>
        {children}
      </body>
    </html>
  );
}