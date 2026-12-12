import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Mubarak Ali - Full Stack Developer",
  description: "Portfolio of Mubarak Ali",
};

export const viewport: Viewport = {
  width: 1200,
  initialScale: 0.32,
  minimumScale: 0.32,
  maximumScale: 3,
  userScalable: true,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">
        {children}

{/* WhatsApp Button - Chatbot ke upar */}
<a
  href="https://wa.me/923400809764?text=Hi%20Mr.%20Mubarak%20Ali%2C%20I%20want%20to%20hire%20you%20for%20a%20project"
  target="_blank"
  style={{
    position: 'fixed',
    bottom: '95px', // chatbot ke upar karne ke liye
    right: '20px',
    zIndex: 9999,
    backgroundColor: '#25D366',
    width: '55px',
    height: '55px',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: '0 4px 15px rgba(0,0,0,0.3)',
  }}
>
  <img 
    src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg" 
    alt="WhatsApp" 
    style={{ width: '32px', height: '32px' }} 
  />
</a>
      </body>
    </html>
  );
}