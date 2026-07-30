"use client";

export default function GlobalError({
  error,
  unstable_retry,
}: {
  error: Error & { digest?: string };
  unstable_retry: () => void;
}) {
  return (
    <html lang="ja">
      <body
        style={{
          minHeight: "100vh",
          margin: 0,
          display: "grid",
          placeItems: "center",
          background: "#eae8e3",
          color: "#1a2b22",
          fontFamily:
            '"Yu Gothic", "Hiragino Kaku Gothic ProN", Meiryo, sans-serif',
        }}
      >
        <main style={{ maxWidth: 520, padding: 32, textAlign: "center" }}>
          <h1
            style={{
              margin: "0 0 16px",
              fontFamily:
                '"Yu Mincho", "Hiragino Mincho ProN", "Noto Serif JP", serif',
              fontSize: 28,
              lineHeight: 1.4,
            }}
          >
            表示中に問題が発生しました
          </h1>
          <p style={{ margin: "0 0 24px", lineHeight: 1.9 }}>
            一時的な読み込みの問題が起きました。もう一度お試しください。
          </p>
          {error.digest ? (
            <p style={{ margin: "0 0 24px", fontSize: 12, opacity: 0.7 }}>
              エラー番号：{error.digest}
            </p>
          ) : null}
          <button
            onClick={() => unstable_retry()}
            style={{
              border: 0,
              background: "#1a2b22",
              color: "#eae8e3",
              cursor: "pointer",
              padding: "12px 24px",
              font: "inherit",
            }}
          >
            再読み込みする
          </button>
        </main>
      </body>
    </html>
  );
}
