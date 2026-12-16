# Caching with Cloudflare (free plan)

GitHub Pages sends `Cache-Control: max-age=600` and we cannot change headers
there, so put Cloudflare in front of it.

1. Create a free Cloudflare account and **Add a site** (the custom domain from `CNAME`).
2. At your registrar, switch the nameservers to the two Cloudflare ones shown.
3. In Cloudflare **DNS**, keep the records for GitHub Pages and set them to **Proxied** (orange cloud):
   - `A` `@` -> `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - `CNAME` `www` -> `<github-user>.github.io`
4. **SSL/TLS** -> set mode to **Full** (not Flexible). Turn on **Always Use HTTPS**.
5. **Caching -> Cache Rules -> Create rule**
   - When: URI Path starts with `/assets/` **or** `/fonts/` **or** `/images/` **or** `/video/`
   - Then: **Eligible for cache**, Edge TTL **1 month**, Browser TTL **1 month**.
   - `/assets/*` filenames are content-hashed by Vite, so you may use **1 year** for that path in a separate rule.
     `/fonts`, `/images`, `/video` keep fixed names, so stay at 1 month.
6. After changing an unhashed file, use **Caching -> Configuration -> Purge Cache** (or purge by URL).

Optional (free): enable **Speed -> Optimization -> Brotli** and **Early Hints**.
