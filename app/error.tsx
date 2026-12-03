"use client";

import { useEffect } from "react";

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);
  return (
    <main className="hero band" style={{ minHeight: "100vh" }}>
      <div className="wrap">
        <h1>Something skipped a beat.</h1>
        <p className="lede">This page hit an error. Your card is safe. Try again.</p>
        <div className="go">
          <button className="btn" onClick={reset}>Try again</button>
          <a className="ghost" href="/">Home</a>
        </div>
      </div>
    </main>
  );
}
