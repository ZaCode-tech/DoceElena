# Doce Elena — Confeitaria & Cookies Artesanais (Taquara / Jacarepaguá)

Site oficial da **Doce Elena Confeitaria**, por **Isabel Gonçalves** e **Elena Gonçalves**, especializada em cookies e biscoitos artesanais na Taquara, Jacarepaguá — Rio de Janeiro.

## Como rodar localmente

```bash
npm install
npm run dev
```

## Como publicar no GitHub Pages

1. Crie um repositório no GitHub (ex.: `doce-elena` na conta `ZaCode-tech`).
2. Envie todos os arquivos desta pasta para a branch `main`.
3. No GitHub, vá em **Settings → Pages** e em **Build and deployment → Source**, selecione **GitHub Actions**.
4. O workflow `.github/workflows/deploy.yml` fará o build e publicará o site automaticamente.

## Como aparecer no Google Search

O `index.html`, `public/robots.txt`, `public/sitemap.xml` e o **JSON-LD (Schema.org)** já estão otimizados para os termos:
- **Doce Elena**
- **Isabel Gonçalves**
- **Elena Gonçalves**
- **Biscoitos / Cookies artesanais**
- **Taquara doce / Taquara Jacarepaguá**

Para acelerar a indexação:
1. Acesse o [Google Search Console](https://search.google.com/search-console).
2. Adicione a URL do seu GitHub Pages (ex.: `https://zacode-tech.github.io/doce-elena/`).
3. Faça a verificação via arquivo HTML (colocando dentro de `public/`) ou meta tag no `index.html`.
4. Envie o `sitemap.xml` e clique em **Solicitar indexação**.
5. Importante: atualize a URL base em `index.html` (`canonical` e `og:url`), `public/robots.txt` e `public/sitemap.xml` caso o nome do repositório seja diferente de `doce-elena`.
