# Figure AI × Gabriel Nogueira — Dashboard Helix Data Creator

Dashboard interativo sobre a operação da Figure AI, criado por Gabriel Nogueira para o processo seletivo de **Operador de Dados (Helix Data Creator)** via Manpower — entrevista com os gestores em 09/12/2026.

**Demo ao vivo:** https://figure-ai-gabriel-nogueira.vercel.app/

## O que tem no dashboard

- **Index ao vivo** — contadores reais da plataforma Index (vídeos, países, valores pagos), lidos do site oficial `figure.ai/index-app` e atualizados de hora em hora.
- **Robôs & Helix** — evolução Figure 01 → Figure 03, Helix e Helix 02, e a fábrica BotQ.
- **Plano & Perfil** — por que eu me encaixo na vaga: experiência com vistoria e protocolo em seguradoras (Évora), moto própria, turno da manhã e disponibilidade imediata.
- **Por que eu mereço?** — cases e princípios de trabalho para a coleta de dados.
- **Na imprensa** — o que TIME, Forbes, Reuters e Bloomberg dizem sobre a Figure.

## Fontes dos dados

Todos os números e fatos são do site oficial **figure.ai** — com uma única exceção, a seção de imprensa, claramente marcada como fonte externa. Pesquisa completa em `research_notes/figure-ai-official-site-facts-20261209-1750` (não incluída neste repositório).

## Como funciona a atualização ao vivo

O arquivo `api/index-stats.js` é uma função serverless (Vercel) que lê os contadores de `https://www.figure.ai/index-app` no servidor e devolve JSON. A página busca `/api/index-stats` ao carregar e a cada 60 minutos, mostrando "Atualizado às HH:MM • fonte: figure.ai/index-app". Se a leitura falhar, os valores fixos continuam visíveis.

## Estrutura

```
figure-ai-dashboard/
├── index.html          # dashboard completo (arquivo único)
├── api/
│   └── index-stats.js  # função serverless — contadores do Index
└── README.md
```

## Deploy

- **Vercel (recomendado):** arraste esta pasta em [vercel.com/new](https://vercel.com/new) — a função `api/index-stats.js` passa a funcionar e os contadores atualizam de hora em hora.
- **GitHub Pages:** funciona como página estática, mas os contadores ficam nos valores fixos (a função serverless não roda).

## Aviso

Projeto **não oficial**, feito para fins de estudo e processo seletivo. Sem afiliação com a Figure AI.

## Autor

Gabriel Nogueira — [LinkedIn](https://www.linkedin.com/in/gabriel-nogueira33/) · [GitHub](https://github.com/Gabriel-Nogueira33) · gabriel.nogueira.oliver@gmail.com
