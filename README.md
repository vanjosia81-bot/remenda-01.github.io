# REMENDA — Plataforma de Serviços Domésticos

> **Seu lar, resolvido.** Marketplace que conecta clientes a profissionais verificados para reparos, reformas e manutenção doméstica na Região Metropolitana do Recife.

---

## 🌐 Acesso Live

Após publicar no GitHub Pages:

| Página | URL |
|--------|-----|
| **Landing Page** | `https://SEU-USUARIO.github.io/NOME-DO-REPO/` |
| **App Web** | `https://SEU-USUARIO.github.io/NOME-DO-REPO/app.html` |
| Termos — Clientes | `https://SEU-USUARIO.github.io/NOME-DO-REPO/pages/termos-cliente.html` |
| Termos — Profissionais | `https://SEU-USUARIO.github.io/NOME-DO-REPO/pages/termos-profissional.html` |
| Política de Privacidade | `https://SEU-USUARIO.github.io/NOME-DO-REPO/pages/privacidade.html` |

> Substitua `SEU-USUARIO` e `NOME-DO-REPO` pelos seus dados reais.

---

## 📁 Estrutura

```
remenda/
├── .nojekyll                   ← Essencial: desativa Jekyll no GitHub Pages
├── index.html                  ← Landing page institucional
├── app.html                    ← App web completo (PWA)
├── manifest.json               ← PWA manifest
├── sw.js                       ← Service Worker (cache offline)
├── 404.html                    ← Página de erro personalizada
├── _config.yml                 ← Config GitHub Pages
├── robots.txt                  ← SEO
├── sitemap.xml                 ← SEO
├── assets/
│   ├── css/remenda.css         ← Variáveis CSS globais
│   ├── js/remenda.js           ← Utilitários JS
│   └── images/                 ← Adicione: icon-192.png, icon-512.png, og-image.png
└── pages/
    ├── termos-cliente.html
    ├── termos-profissional.html
    └── privacidade.html
```

---

## 🚀 Publicar no GitHub Pages — Passo a Passo

### Método 1 — Upload direto (mais fácil, sem instalar nada)

1. Acesse [github.com](https://github.com) e faça login (crie conta se precisar — é grátis)
2. Clique em **"+"** → **"New repository"**
   - Nome: qualquer nome (ex: `remenda`)
   - Visibilidade: **Public** ← obrigatório para GitHub Pages gratuito
   - Deixe os outros campos em branco
   - Clique **"Create repository"**
3. Na página do repositório, clique em **"uploading an existing file"**
4. **Extraia o ZIP** e arraste **todos os arquivos e pastas** para o campo de upload
   - ⚠️ Inclua o arquivo `.nojekyll` (pode estar oculto — pressione Ctrl+H no Windows ou Cmd+Shift+. no Mac para exibir arquivos ocultos)
5. No campo "Commit changes", escreva: `feat: lançamento REMENDA v1.0`
6. Clique **"Commit changes"**
7. Vá em **Settings** → **Pages** (menu lateral esquerdo)
8. Em "Source": selecione **"Deploy from a branch"**
9. Branch: **main** | Folder: **/ (root)**
10. Clique **Save**
11. Aguarde **2–3 minutos** e acesse a URL mostrada na própria página de Settings

### Método 2 — GitHub Desktop (Windows/Mac, visual)

1. Baixe [GitHub Desktop](https://desktop.github.com) e instale
2. Faça login com sua conta GitHub
3. **File** → **New Repository** → nome: `remenda` → Create
4. Abra a pasta do repositório criado e copie todos os arquivos do ZIP para lá
5. No GitHub Desktop: clique **"Commit to main"** → **"Publish repository"** → desmarque "Keep private"
6. Ative GitHub Pages conforme passos 7–11 do Método 1

### Método 3 — Git (linha de comando)

```bash
git clone https://github.com/SEU-USUARIO/remenda.git
cd remenda
# Copie todos os arquivos extraídos do ZIP para esta pasta
git add .
git commit -m "feat: lançamento REMENDA v1.0"
git push origin main
```

---

## ⚠️ Problemas comuns e soluções

| Problema | Causa | Solução |
|----------|-------|---------|
| Tela branca | `.nojekyll` não foi enviado | Certifique-se de incluir o arquivo `.nojekyll` no upload |
| Página 404 | GitHub Pages não ativado | Vá em Settings → Pages e ative conforme passo 7 |
| CSS não carrega | Upload incompleto | Verifique se a pasta `assets/` foi enviada junto |
| Fonte estranha | Google Fonts bloqueada | Normal em redes corporativas; funciona no celular/dados |

---

## 📱 Instalar como App (PWA)

Com o `manifest.json` e `sw.js` incluídos, o site pode ser instalado como app:

- **Android (Chrome)**: Menu ⋮ → "Adicionar à tela inicial"
- **iOS (Safari)**: Botão compartilhar ⬆ → "Adicionar à Tela de Início"

---

## 🔗 Domínio próprio (opcional)

Para usar `www.remenda.app` ou outro domínio:

1. Registre o domínio (Registro.br para `.app.br`, Namecheap para `.app`)
2. GitHub → Settings → Pages → **Custom domain** → digite `www.seudominio.com`
3. No seu provedor DNS, adicione:
   ```
   Tipo: CNAME  |  Nome: www  |  Valor: SEU-USUARIO.github.io
   ```
4. Marque **"Enforce HTTPS"**

---

## 🏢 Sobre

**REMENDA Plataforma Digital Ltda.**  
CNPJ: XX.XXX.XXX/0001-XX · Recife, Pernambuco  
contato@remenda.app | dpo@remenda.app

© 2026 Todos os direitos reservados.
