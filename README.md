# Cartão Sete Vidas — Landing Page

Landing page de conversão do Cartão Sete Vidas. HTML standalone, sem build tools.

## Estrutura

```
cartao-sete-vidas/
├── index.html        # Página principal (10 seções)
├── css/style.css     # Design system completo
├── js/script.js      # Menu mobile + FAQ + rastreamento
└── assets/
    └── logo.png      # Copiar de: lp/cartao/assets/logo.png
```

## Seções

1. Hero com card de destaque (desktop)
2. Benefícios do Cartão
3. Planos (Light / Básico / Especial / Premium)
4. Programa de Indicação — 30% de desconto
5. VIVA+ Telemedicina
6. SETEZEN Telepsicologia
7. Especialidades médicas
8. Exames e descontos
9. FAQ
10. CTA WhatsApp

## Antes de publicar

1. Copiar `logo.png` para `assets/logo.png`
2. Substituir `G-XXXXXXXXXX` pelo ID real do GA4
3. Substituir `0000000000000` pelo ID real do Meta Pixel

## GitHub Pages

1. Criar repositório `cartao-sete-vidas` no GitHub
2. Push: `git remote add origin <url> && git push -u origin main`
3. Settings → Pages → Branch: `main` / Root: `/ (root)`
4. URL: `https://<usuario>.github.io/cartao-sete-vidas/`

## Identidade visual

| Token       | Valor     | Uso                        |
|-------------|-----------|----------------------------|
| `--verde`   | `#046836` | Marca, títulos, botões     |
| `--amarelo` | `#F4B400` | CTA padrão                 |
| `--azul`    | `#0057B8` | VIVA+ (telemedicina)       |
| `--roxo`    | `#5B2D8E` | SETEZEN (telepsicologia)   |
| Montserrat  | 600/700/800 | Headlines e botões       |
| Poppins     | 400/500   | Corpo do texto             |
