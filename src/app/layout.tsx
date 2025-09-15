
import './globals.css';
export const metadata = {
  title: 'Buyer Lead App',
  description: 'Scaffold for Buyer Lead Intake',
}
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header style={{padding:16, borderBottom: '1px solid #ddd'}}>
          <h1>Buyer Lead App</h1>
        </header>
        <main style={{padding:16}}>{children}</main>
      </body>
    </html>
  );
}
