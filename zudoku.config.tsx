import type { ZudokuConfig } from "zudoku";

const config: ZudokuConfig = {
  // GitHub Pages serves a project site at https://<user>.github.io/<repo>/
  // so the base path must be equal to the repository name.
  basePath: "/blog-platform-api-docs",

  site: {
    title: "Blog Platform API",
  },

  navigation: [
    // Top menu item 1: guides. Its items form the LEFT menu.
    {
      type: "category",
      label: "Documentation",
      items: [
        { type: "doc", file: "installation", label: "Installation", icon: "download" },
        { type: "doc", file: "authorization", label: "Authorization", icon: "key-round" },
        { type: "doc", file: "about", label: "About", icon: "info" },
      ],
    },
    // Top menu item 2: the generated API reference (from apis/openapi.yaml).
    {
      type: "link",
      to: "/api",
      label: "API Reference",
    },
    // Top menu item 3: short description of the project author.
    {
      type: "link",
      to: "/author",
      label: "About",
    },
  ],

  redirects: [{ from: "/", to: "/installation" }],

  apis: [
    {
      type: "file",
      input: "./apis/openapi.yaml",
      path: "/api",
    },
  ],

  docs: {
    files: "/pages/**/*.{md,mdx}",
  },
};

export default config;
