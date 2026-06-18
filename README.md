# Cartão Sete Vidas — Landing Page

Landing page do Cartão Sete Vidas. HTML standalone, sem dependências de build.

## Estrutura

```
cartao-sete-vidas/
├── index.html        # Página principal
├── css/
│   └── style.css     # Todos os estilos
├── js/
│   └── script.js     # FAQ accordion + scroll + eventos WhatsApp
└── assets/
    └── logo.png      # Logo da clínica (copiar de lp/cartao/assets/)
```

## Configuração antes de publicar

1. **Logo:** copiar `lp/cartao/assets/logo.png` para `assets/logo.png`
2. **GA4:** substituir `G-XXXXXXXXXX` pelo ID real em `index.html`
3. **Meta Pixel:** substituir `0000000000000` pelo ID real em `index.html`

## GitHub Pages

1. Criar repositório `cartao-sete-vidas` no GitHub
2. Push do código
3. Settings → Pages → Branch: `main` / Folder: `/ (root)`
4. URL gerada: `https://<usuario>.github.io/cartao-sete-vidas/`

### Domínio personalizado (opcional)

Para servir em `setevidasclinica.com.br/lp/cartao/` via Hostinger VPS:
- Fazer o deploy direto no servidor via Git ou FTP
- O GitHub Pages pode ser usado como staging antes do deploy em produção
