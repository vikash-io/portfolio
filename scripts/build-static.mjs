import fs from "node:fs";
import path from "node:path";
import ts from "typescript";

const root = process.cwd();
const srcDir = path.join(root, "src");
const outDir = path.join(root, "dist");

fs.rmSync(outDir, { recursive: true, force: true });
fs.mkdirSync(outDir, { recursive: true });

const compilerOptions = {
  target: ts.ScriptTarget.ES2022,
  module: ts.ModuleKind.ESNext,
  jsx: ts.JsxEmit.ReactJSX,
  jsxImportSource: "react",
  esModuleInterop: true,
  skipLibCheck: true,
};

function walk(dir) {
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name === "api" || entry.name === "projects" || entry.name === "app") {
        continue;
      }
      results.push(...walk(full));
    } else if (/\.(ts|tsx)$/.test(entry.name)) {
      results.push(full);
    }
  }
  return results;
}

const files = walk(srcDir);

function rewriteImports(code, fileDir) {
  return code.replace(
    /(from\s+["']|import\s+["']|import\s*\(\s*["'])([^"']+)(["'])/g,
    (match, prefix, spec, suffix) => {
      if (spec.startsWith("@/")) {
        const targetAbs = path.join(outDir, "src", spec.slice(2));
        let rel = path.relative(fileDir, targetAbs).replace(/\\/g, "/");
        if (!rel.startsWith(".")) rel = "./" + rel;
        return `${prefix}${rel}.js${suffix}`;
      }
      if (spec.startsWith("./") || spec.startsWith("../")) {
        if (!/\.(js|css|json)$/.test(spec)) {
          return `${prefix}${spec}.js${suffix}`;
        }
      }
      return match;
    }
  );
}

for (const file of files) {
  const source = fs.readFileSync(file, "utf8");
  const { outputText } = ts.transpileModule(source, { compilerOptions, fileName: file });
  const relFromRoot = path.relative(root, file).replace(/\.(ts|tsx)$/, ".js");
  const dest = path.join(outDir, relFromRoot);
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  const rewritten = rewriteImports(outputText, path.dirname(dest));
  fs.writeFileSync(dest, rewritten, "utf8");
}

const rawCss = fs.readFileSync(path.join(srcDir, "app", "globals.css"), "utf8");
fs.writeFileSync(path.join(outDir, "globals.css"), rawCss, "utf8");

const html = `<!doctype html>
<html lang="en" class="h-full antialiased dark">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Vikash — AI Developer. Software Engineer. Technology Builder.</title>
    <meta
      name="description"
      content="Portfolio of Vikash — AI Developer, Software Engineer, and Technology Builder from Coimbatore, India."
    />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link
      href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=JetBrains+Mono:wght@400;500&family=Plus+Jakarta+Sans:wght@400;500;600;700&family=Space+Grotesk:wght@500;600;700&display=swap"
      rel="stylesheet"
    />
    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
    <style type="text/tailwindcss">
${rawCss.replace('@import "tailwindcss";', "")}
    </style>
    <style>
      :root {
        --font-heading: "Space Grotesk", system-ui, sans-serif;
        --font-editorial: "Instrument Serif", Georgia, serif;
        --font-body: "Plus Jakarta Sans", system-ui, sans-serif;
        --font-code: "JetBrains Mono", monospace;
      }
    </style>
    <script type="importmap">
      {
        "imports": {
          "react": "https://esm.sh/react@19.1.0",
          "react/jsx-runtime": "https://esm.sh/react@19.1.0/jsx-runtime",
          "react-dom/client": "https://esm.sh/react-dom@19.1.0/client",
          "framer-motion": "https://esm.sh/framer-motion@11.15.0?external=react,react-dom",
          "lucide-react": "https://esm.sh/lucide-react@0.511.0?external=react",
          "three": "https://esm.sh/three@0.174.0",
          "gsap": "https://esm.sh/gsap@3.12.7"
        }
      }
    </script>
  </head>
  <body class="min-h-full flex flex-col bg-[#0c0d10] text-[#f4f2ed] selection:bg-[#4c6ef5]/30 selection:text-white">
    <div id="root" class="flex min-h-screen flex-col"></div>
    <script type="module">
      import { StrictMode, createElement } from "react";
      import { createRoot } from "react-dom/client";
      import App from "/src/App.js";
      createRoot(document.getElementById("root")).render(
        createElement(StrictMode, null, createElement(App))
      );
    </script>
  </body>
</html>
`;

fs.writeFileSync(path.join(outDir, "index.html"), html, "utf8");
fs.writeFileSync(path.join(outDir, "404.html"), html, "utf8");
fs.writeFileSync(path.join(outDir, "robots.txt"), "User-agent: *\nAllow: /\n", "utf8");
console.log("Built", files.length, "modules into dist/");
