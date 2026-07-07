import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Salomon XT-6 3D Viewer",
  description: "Interactive 3D viewer for the Salomon XT-6 sneaker",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body style={{ margin: 0, padding: 0, overflow: "hidden" }}>
        {children}
      </body>
    </html>
  );
}
