import './globals.css';

export const metadata = {
  title: 'CWA Pricing — Crafts Woman Alley',
  description: 'Business pricing and product management system for Crafts Woman Alley',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
