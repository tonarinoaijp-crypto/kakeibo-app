import "./globals.css";

export const metadata = {
  title: "家計簿アプリ",
  description: "収入・支出を管理する家計簿アプリ",
};

export default function RootLayout({ children }) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  );
}
