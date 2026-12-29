"use client";

/** Last resort, when even the layout fails. It relies on nothing else in the project. */
export default function GlobalError({ reset }: { reset: () => void }) {
  const link = { color: "#0C0E0D", background: "#D6F53A", border: 0, padding: "1rem 1.5rem", font: "inherit", fontWeight: 600, textDecoration: "none", cursor: "pointer" };
  return (
    <html lang="en-CA">
      <body style={{ margin: 0, minHeight: "100vh", display: "grid", alignContent: "center", gap: "1.5rem", padding: "2rem", background: "#0C0E0D", color: "#F6F7F3", font: "1.125rem/1.5 Arial, sans-serif", boxSizing: "border-box" }}>
        <h1 style={{ margin: 0, fontSize: "3rem", lineHeight: 1 }}>Malhar Mahajan</h1>
        <p style={{ margin: 0 }}>This page didn’t load. Please try again.</p>
        <p style={{ margin: 0, display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
          <button type="button" onClick={reset} style={link}>Try again</button>
          <a href="/general_resume.pdf" style={link}>Open my resume</a>
        </p>
      </body>
    </html>
  );
}
