export const metadata = {
  title: "SEC Someshwar College - Chat Assistant",
  description: "Chat assistant for SEC Someshwar College",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, padding: 0, fontFamily: "sans-serif", background: "#f0f4f8" }}>
        {children}
      </body>
    </html>
  );
}
