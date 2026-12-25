---
title: "França: vazamento na comissão da carteira de imprensa atinge 156.839 contas"
description: "Um perfil invadido deu acesso aos dados de outras contas, e endereços de jornalistes sob ameaça foram expostos."
pubDate: 2026-12-25T17:02:29-03:00
sourceName: "CCIJP"
sourceUrl: "https://ccijp.fr/la-commission-de-la-carte-de-presse-victime-dune-cyberattaque-ayant-entraine-le-vol-de-donnees-personnelles/"
cover: "https://covers.duarte.top/covers/20261225-ccijp-carteira-imprensa-vazamento-0755.jpg"
tipo: incidente
pais: eu
tags: ["vazamento", "jornalistas", "franca", "dados-pessoais", "controle-de-acesso"]
---

**Em uma linha:** o mesmo endereço residencial que é um dado comum para muita gente vira risco físico para um jornalista ameaçado, e a proteção precisa considerar essa diferença.

## O que aconteceu
A Commission de la carte d'identité des journalistes professionnels (CCIJP), que emite a carteira de imprensa na França, confirmou em 22 de dezembro de 2026 o roubo de dados pessoais de sua plataforma de pedidos. São 156.839 contas, de titulares ou não da carteira, incluindo jornalistas aposentados.

A comissão diz que soube do ataque em 21 de dezembro e suspendeu a plataforma. As primeiras investigações indicam que, a partir de um perfil invadido, uma falha de segurança permitiu acessar informações de outras contas. Foram levados dados de identidade, contatos pessoais e fotografias, além de dados de identidade e contatos profissionais de contas de empregadores. Dados bancários não foram afetados, segundo a CCIJP.

O Have I Been Pwned informa que o material foi publicado em um fórum de hackers. O serviço contou cerca de 85 mil e-mails únicos e lista também data e local de nascimento, nacionalidade, telefone e endereço.

O caso foi notificado à CNIL, a autoridade francesa de proteção de dados, e o Ministério Público de Paris abriu investigação. Um suspeito de 19 anos foi detido em Tours em 22 de dezembro, segundo a franceinfo.

## Por que importa
A base reúne pessoas que podem ser alvo por causa do trabalho. A própria CCIJP pediu atenção especial a quem usa pseudônimo, cobre temas sensíveis ou já recebeu ameaças. Um jornalista citado pela franceinfo relatou que se protegia havia oito anos com uma caixa postal.

A comissão explica que mantém dados históricos para comprovar tempo de profissão e conceder a carteira honorária. A finalidade existe, mas não obriga a deixar todos os campos, como endereço e telefone, acessíveis na plataforma online.

## Leitura de risco
| Vetor | Evidência pública | Gravidade |
| --- | --- | --- |
| Acesso a contas de terceiros | Perfil invadido e falha que abria dados de outras contas | Crítica |
| Endereço e identidade de pessoas ameaçadas | Dados pessoais publicados em fórum, segundo o Have I Been Pwned | Crítica |
| Phishing na renovação das carteiras de 2027 | Alerta da própria CCIJP | Alta |
| Histórico de aposentados | Incluídos nas 156.839 contas | Alta |

## O que fazer nesta semana
1. Testar se um usuário autenticado consegue abrir o registro de outro trocando identificadores na URL ou na API — dono: segurança de aplicações.
2. Marcar na base os grupos para quem endereço, foto ou telefone representa risco físico e restringir esses campos — dono: privacidade e dono do sistema.
3. Retirar do ambiente online o histórico que só serve para comprovação eventual — dono: arquitetura de dados.
4. Sinal de que funcionou: uma conta que consulta registros em sequência é bloqueada e gera alerta no mesmo dia.
