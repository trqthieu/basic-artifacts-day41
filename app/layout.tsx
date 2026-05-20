export const metadata = {
  title: 'Bài Tập 1 - Artifacts',
  description: 'Next.js artifacts exercise',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="vi">
      <body>{children}</body>
    </html>
  );
}
