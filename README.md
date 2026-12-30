# clankyard.ai

The one-page site about [ClankYard](https://github.com/Krathos-systems/clankyard), for `clankyard.ai`. Vite, React, TypeScript and Tailwind.
It only informs: no login, form, cookies or analytics, and nothing is loaded from another origin.

```bash
npm ci
npm run dev                # http://localhost:5173
npm test && npm run build
docker build -t clankyard-web . && docker run --rm -p 127.0.0.1:8080:80 clankyard-web   # as in production
```

## Deployment

Every push to `main` goes to GitHub Pages (`pages.yml`). Its files are linked from `/`, so the site only works on a domain of its own, not at `github.io/clankyard-dot-ai`.
The Dockerfile is for hosting it elsewhere; the security headers in `nginx.conf` do not count on Pages.

## License

[AGPL-3.0](LICENSE), like ClankYard itself.
