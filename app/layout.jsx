import './globals.css';

export const metadata = {
  title: 'Tools Issue Management System',
  description: 'Manage tool inventory and issue/return for mechanics',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
