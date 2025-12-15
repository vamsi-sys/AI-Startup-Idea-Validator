import "./globals.css";

export const metadata = {
  title: "AI Startup Idea Validator",
  description: "Validate startup ideas with AI-powered insights",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="bg-neutral-950 text-white overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
