# Cadastro de novos parceiros — campos (base para o Google Forms)

Os mesmos campos alimentam `src/data/partners.js`: cada resposta vira um objeto na lista `PARTNERS`, sem mudar layout nem componentes.

## Obrigatórios
| Campo | Tipo no Forms | Observação |
|---|---|---|
| Nome do estabelecimento | resposta curta | nome completo |
| Nome curto / marca | resposta curta | usado em botões e mensagens |
| Categoria | múltipla escolha | Clínica multidisciplinar · Espaço esportivo · Outra (informar) |
| Resumo (até 140 caracteres) | resposta curta | texto do cartão |
| WhatsApp com DDD | resposta curta | usado no botão "Chamar no WhatsApp" |
| Endereço completo | parágrafo | rua, número, bairro, cidade/UF |
| Autorização de divulgação | caixa de seleção | declara ter direitos sobre logo, fotos e textos enviados |
| Responsável pelo cadastro (nome e contato) | resposta curta | uso interno, não é publicado |

## Opcionais (aparecem no modal quando preenchidos)
| Campo | Tipo no Forms |
|---|---|
| Logo (PNG/SVG, fundo transparente) | upload de arquivo |
| Fotos do estabelecimento (até 5, JPG) | upload de arquivo |
| Descrição institucional (até 600 caracteres) | parágrafo |
| Serviços oferecidos | parágrafo (um por linha) |
| Benefícios e diferenciais para a comunidade autista | parágrafo (um por linha) |
| Telefone fixo | resposta curta |
| E-mail de contato | resposta curta |
| Link do Google Maps / Google Meu Negócio | resposta curta |
| Instagram, Facebook e site | resposta curta |
| Horário de funcionamento | resposta curta |

## Estrutura técnica (`PARTNERS[]`)
`id`, `category`, `name`, `shortName`, `kind`, `logo`, `photos[]`, `summary`, `description`, `services[]`, `benefits[]`, `address{street,district,city,uf}`, `phone`, `whatsapp` (só dígitos, com 55), `email`, `instagram`, `website`, `maps`.
