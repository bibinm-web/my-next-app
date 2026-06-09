import "./globals.css";

export const metadata = {
  title: "NovaFlow — Premium Automation Platform",
  description:
    "A polished landing page hero for a premium business automation platform with a conversion-focused consultation form.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
