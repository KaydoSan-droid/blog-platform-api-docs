# Blog Platform API – documentation

REST API of an educational **blog platform** (entities `Article`, `Comment`), described in
[OpenAPI 3.0.3](apis/openapi.yaml) and published as a documentation site built with
[Zudoku](https://zudoku.dev/).

- Site: https://KaydoSan-droid.github.io/blog-platform-api-docs/
- Python SDK: https://github.com/KaydoSan-droid/blog-platform-sdk-python

## Structure

```
apis/openapi.yaml          OpenAPI document (source of the API reference)
pages/installation.mdx     left menu: Installation
pages/authorization.mdx    left menu: Authorization
pages/about.mdx            left menu: About (the API)
pages/author.mdx           top menu: About (the author)
zudoku.config.tsx          navigation, API settings, basePath for GitHub Pages
.github/workflows/deploy.yml  build and deploy to GitHub Pages
```

## Run locally

Node.js 22.22 or newer is required.

```bash
npm install
npm run dev        # http://localhost:3000/blog-platform-api-docs/
npm run build      # static site in dist/blog-platform-api-docs
```

## Deploy to GitHub Pages

1. Create a repository named `blog-platform-api-docs` and push this project to the `main` branch.
2. In the repository: **Settings -> Pages -> Build and deployment -> Source: GitHub Actions**.
3. The workflow `Deploy docs to GitHub Pages` builds the site and publishes it at
   `https://KaydoSan-droid.github.io/blog-platform-api-docs/`.

If the repository has another name, change `basePath` in `zudoku.config.tsx` and the artifact
`path` (`dist/<repo-name>`) in `.github/workflows/deploy.yml`.
