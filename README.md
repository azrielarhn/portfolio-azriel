# Azriel — IT Portfolio (React + Vite)

Portfolio responsive (mobile & desktop), ringan, dan mudah di-host di **GitHub Pages**.

## Fitur
- Responsive layout (mobile-first)
- Dark / Light mode + simpan preferensi (localStorage)
- Navbar + menu mobile
- Section: About, Skills, Projects, Experience, Contact
- Tombol "copy email", CTA, dan kartu proyek
- Mudah ganti isi data lewat `src/data/profile.js`
- Build untuk GitHub Pages tanpa ribet (`base: './'`)

## Cara Jalankan (Local)
```bash
npm install
npm run dev
```

## Cara Build
```bash
npm run build
npm run preview
```

## Deploy ke GitHub Pages (paling mudah)
1. Buat repo baru di GitHub: misalnya `azriel-portfolio`
2. Upload semua file project ini ke repo tersebut
3. Di GitHub Repo → **Settings** → **Pages**
4. Pada **Build and deployment**, pilih:
   - **Source:** GitHub Actions
5. Buat file workflow: `.github/workflows/deploy.yml` (lihat contoh di bawah)
6. Push ke branch `main` → tunggu Actions selesai → link Pages akan muncul di Settings → Pages

### Contoh Workflow GitHub Actions
Buat folder `.github/workflows` lalu file `deploy.yml`:
```yml
name: Deploy to GitHub Pages

on:
  push:
    branches: ["main"]

permissions:
  contents: read
  pages: write
  id-token: write

concurrency:
  group: "pages"
  cancel-in-progress: true

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: 'npm'
      - run: npm ci
      - run: npm run build
      - uses: actions/upload-pages-artifact@v3
        with:
          path: dist

  deploy:
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    runs-on: ubuntu-latest
    needs: build
    steps:
      - id: deployment
        uses: actions/deploy-pages@v4
```

## Ganti Konten
- Edit: `src/data/profile.js`
- Ganti foto: `public/avatar.png`

## Catatan
Kalau mau domain sendiri, atur di Settings → Pages.
