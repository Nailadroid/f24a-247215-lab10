import "./globals.css";

export const metadata = { title: "Exam Office" };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <header>Exam Office</header>
        <main>{children}</main>
        <footer>247215</footer>
      </body>
    </html>
  );
}