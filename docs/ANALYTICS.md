# Métricas (GA4) — eventos e configuração

O código está pronto. O ID de métricas do GA4 vai na variável `VITE_GA_MEASUREMENT_ID` (Render > Environment). Sem ele, nada é carregado nem enviado.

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
| `volunteer_form_click` | clica em "Quero ser voluntário" (abre o Google Forms em nova aba) | `origin`: `hero` \| `participe` |
| `donation_form_valid` / `partnership_form_valid` / `advertiser_form_valid` / `feirinha_form_valid` | formulário validado (os dados **não** vão ao GA) | `form_id` |
| `donation_whatsapp_click` / `partnership_whatsapp_click` / `advertiser_whatsapp_click` / `feirinha_whatsapp_click` | encaminha ao WhatsApp (envio do formulário ou "Abrir novamente"). **Não é inscrição confirmada**: a pessoa precisa enviar a mensagem | `form_id`, `source`: `submit` \| `retry` |
| `feirinha_art_click` / `feirinha_cta_click` | clica na arte / no botão da Feirinha na home | `origin` |
| `feirinha_page_view` | abre a página de inscrição da Feirinha | — |
| `participate_option_select` | escolhe voluntário/doador/parceiro/anunciante | `option` |
| `news_open` | abre uma notícia | `news_id`, `news_type` |
| `gallery_photo_open` | amplia uma foto | `photo_id`, `event_id`, `origin` (`home` \| `gallery`) |
| `gallery_page_cta_click` | clica em “Veja toda a nossa galeria” | `origin` |
| `gallery_album_open` | abre um álbum da galeria | `event_id`, `origin` (`gallery` \| `direct`) |
| `news_gallery_click` | clica em “Veja mais fotos…” na notícia | `news_id`, `event_id` |
| `news_whatsapp_click` | clica no número ou no botão de WhatsApp da notícia | `news_id`, `origin` (`texto` ou `botao`) |
| `whatsapp_float_click` | clica no botão flutuante de WhatsApp | `origin` (caminho da página) |
| `gallery_video_play` | toca um vídeo | `video_id` |

Visitantes, páginas vistas, origem, dispositivos e páginas mais acessadas já vêm prontos no GA4.

## Pendências externas (a cliente/administração)

1. Criar a propriedade GA4 (conta do Instituto) e copiar o **ID de métricas** (`G-XXXXXXXXXX`).
2. Colocar o ID em `VITE_GA_MEASUREMENT_ID` (ver `.env.example`; no Render: *Environment*) e publicar.
3. No GA4 → *Admin → Definições personalizadas*, registrar como **dimensões personalizadas de evento**: `partner_id`, `partner_name`, `partner_category`, `form_id`, `source`, `origin`, `news_id`. Sem isso, o GA4 recebe os parâmetros mas não os exibe nos relatórios.
4. Marcar como **eventos principais** (conversões): `volunteer_form_click`, `partner_whatsapp_click`, `donation_form_valid`, `partnership_form_valid`, `advertiser_form_valid`, `feirinha_form_valid`.
5. Dar à cliente acesso de *Leitor* à propriedade, ou conectar o GA4 a um painel no **Looker Studio** (fonte "Google Analytics 4") com filtro por `partner_id` para o relatório individual de cada parceiro.

## Voluntariado

O cadastro é feito no **Google Forms oficial da cliente** ("VOLUNTÁRIO - IACG"), aberto em nova aba. O link fica em `LINKS.volunteerForm` (`src/config.js`); para trocar de formulário, altere só ali. As respostas ficam na conta Google da cliente, não no site.
