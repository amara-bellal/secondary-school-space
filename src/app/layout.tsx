import type { Metadata } from "next";
import "./globals.css";


export const metadata: Metadata = {
  title: {
    default : "فضاء الثانوية" ,
    template : "فضاء الثانوية | %s", 
  },
  
  icons : "/images/logo/primary_logo.png"
};




export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" >
      <body>
        {children}
      </body>
    </html>
  );
}
