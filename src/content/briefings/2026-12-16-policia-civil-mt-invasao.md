---
title: "Operação Ravenloft: invasores entraram nos sistemas da Polícia Civil de MT com credenciais válidas"
description: "Nenhuma falha explorada, nenhum dado alterado, e ainda sem resposta sobre o que as APIs entregaram em dois dias."
pubDate: 2026-12-16T17:02:00-03:00
sourceName: "Terra MT Digital"
sourceUrl: "https://terramtdigital.com.br/policia/policia-civil-de-mt-prende-tres-suspeitos-por-invasao-de-sistemas-e-tentativa-de-roubo-de-dados-institucionais"
cover: "https://covers.duarte.top/covers/20261215-operacao-ravenloft-pc-mt-1214.jpg"
tipo: incidente
pais: br
tags: ["invasao", "credenciais", "setor-publico", "brasil"]
---

**Em uma linha:** o login legítimo passou por todos os controles; foi o padrão de consultas que denunciou o ataque.

## O que aconteceu
A Polícia Civil de Mato Grosso (PJC-MT) deflagrou em 15 de dezembro de 2026 a Operação Ravenloft contra um grupo suspeito de acessar sem autorização sistemas corporativos da instituição.

- Segundo a polícia, o acesso começou em 21 de novembro de 2026 e foi identificado dois dias depois pelo Centro de Operações de Segurança (SOC), após tráfego anômalo de um IP externo.
- Os suspeitos teriam usado credenciais válidas e contratado um servidor virtual (VPS) de uma empresa de hospedagem em São Paulo, de onde programas automatizados consultavam domínios e APIs da PJC-MT para obter informações institucionais.
- Até agora, segundo a polícia, não há indício de exploração de falhas de software nem de alteração na integridade dos bancos de dados.
- Foram cumpridas dez ordens judiciais em Jataí (GO) e São Paulo (SP): três prisões temporárias, quatro mandados de busca e apreensão e três de afastamento de sigilo telemático. Um adolescente foi apreendido em flagrante em Jataí.
- Os investigados respondem por associação criminosa e invasão qualificada de dispositivo informático, pela obtenção de conteúdo de comunicações ou segredos institucionais. A investigação é da Delegacia de Repressão a Crimes de Informática (DRCI).

## Por que importa
Um ataque feito só com credenciais válidas não aparece como falha: para o sistema, é um usuário autorizado. Em uma polícia, as APIs internas podem devolver dados de investigações, de vítimas e de servidores. A polícia não informou como as credenciais foram obtidas nem se houve extração de dados.

## Leitura de risco
| Vetor | Evidência pública | Gravidade |
| --- | --- | --- |
| Credencial válida em mãos de terceiros | PJC-MT diz que o acesso usou credenciais válidas | Alta |
| Consulta automatizada a APIs | Scripts a partir de VPS consultavam domínios e APIs da corporação | Alta |
| Escopo de dados desconhecido | Polícia não informou se houve extração | Média |
| Detecção | SOC identificou o tráfego anômalo em dois dias | Baixa |

## O que fazer nesta semana
1. Inventariar quais dados cada API interna devolve e para quais perfis de credencial — dono: arquitetura e segurança de aplicações.
2. Criar alertas de volume e de origem (IP de hospedagem, automação) por credencial nas APIs que expõem dados pessoais — dono: SOC.
3. Sinal de que funcionou: em um teste com uma credencial real fazendo consultas em massa a partir de uma VPS, o alerta dispara em horas e a equipe sabe dizer quais registros foram lidos.
