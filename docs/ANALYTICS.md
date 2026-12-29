# Métricas (GA4) — eventos e configuração

O código está pronto. Falta apenas o **ID de métricas do GA4** (ver "Pendências"). Sem ele, nada é carregado nem enviado.

- Só carrega depois do **consentimento** de estatísticas (banner LGPD). Se a pessoa recusar ou revogar, deixa de medir.
- **Nenhum dado pessoal** de formulário (nome, e-mail, telefone, mensagem) vai ao Analytics — só identificadores de conteúdo.
- IP anonimizado e sinais de publicidade do Google desativados.

## Eventos

| Evento | Quando dispara | Parâmetros |
|---|---|---|
| `partner_view` | cartão do parceiro aparece na tela (1x por visita) | `partner_id`, `partner_name`, `partner_category` |
| `partner_modal_open` | abre "Conheça o parceiro" | idem |
| `partner_whatsapp_click` | clica em WhatsApp do parceiro | idem + `source` (`number` ou `button`) |
| `partner_location_click` | clica no endereço ou em "Ver no Google Maps" | idem + `source` (`address` ou `button`) |
| `partner_list_cta_click` | clica em "Conheça todos os nossos parceiros" | `origin` |
| `partner_filter_select` | escolhe filtro na página /parceiros/ | `category` |
| `partner_phone_click` / `partner_email_click` / `partner_website_click` | clica no telefone/e-mail/site | idem |
| `partner_social_click` | clica em rede social do parceiro | idem + `network` |
| `partner_cta_click` | "Quero ser parceiro" nas seções de parceiros | `origin` |
| `volunteer_submit` | inscrição enviada (Google Forms) ou encaminhada (e-mail/WhatsApp) | `method`: `form` \| `email` \| `whatsapp` |
| `donation_interest` | clica em "Conversar sobre doação" | `donation_type` |
| `partnership_interest` | envia o formulário de parceria/anúncio | `interest_type`: `parceiro` \| `patrocinio` \| `anuncio` \| `outro` |
| `participate_option_select` | escolhe voluntário/doador/parceiro | `option` |
| `news_open` | abre uma notícia | `news_id`, `news_type` |
| `gallery_photo_open` | amplia uma foto | `photo_id`, `edition_id` |
| `gallery_video_play` | toca um vídeo | `video_id` |

Visitantes, páginas vistas, origem, dispositivos e páginas mais acessadas já vêm prontos no GA4.

## Pendências externas (a cliente/administração)

1. Criar a propriedade GA4 (conta do Instituto) e copiar o **ID de métricas** (`G-XXXXXXXXXX`).
2. Colocar o ID em `VITE_GA_MEASUREMENT_ID` (ver `.env.example`; no Render: *Environment*) e publicar.
3. No GA4 → *Admin → Definições personalizadas*, registrar como **dimensões personalizadas de evento**: `partner_id`, `partner_name`, `partner_category`, `donation_type`, `interest_type`, `method`, `news_id`. Sem isso, o GA4 recebe os parâmetros mas não os exibe nos relatórios.
4. Marcar como **eventos principais** (conversões): `volunteer_submit`, `partner_whatsapp_click`, `partnership_interest`, `donation_interest`.
5. Dar à cliente acesso de *Leitor* à propriedade, ou conectar o GA4 a um painel no **Looker Studio** (fonte "Google Analytics 4") com filtro por `partner_id` para o relatório individual de cada parceiro.

## Voluntariado → Google Forms/Planilhas

O formulário do site envia ao **Google Forms** (que grava na planilha e pode avisar por e-mail). Falta:

1. Criar o Google Form com 6 perguntas de resposta curta/parágrafo: nome, WhatsApp, e-mail, área de atuação, disponibilidade, como contribuir.
2. Vincular as respostas a uma planilha e ativar *Receber notificações por e-mail* para `autismocampogranderj@gmail.com`.
3. Informar o ID do formulário e o `entry.N` de cada pergunta nas variáveis `VITE_VOLUNTEER_*` (ver `.env.example`).

Enquanto isso não for feito, o site **não finge enviar**: orienta a pessoa a enviar a inscrição por e-mail ou WhatsApp com os dados já preenchidos.
