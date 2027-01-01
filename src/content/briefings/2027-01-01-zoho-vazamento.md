---
title: "Zoho: dois funcionários enganados e registros de clientes copiados"
description: "Os dados dentro dos aplicativos ficaram de fora, mas faturas e contratos bastam para um golpe convincente."
pubDate: 2027-01-01T08:34:51-03:00
sourceName: "Zoho"
sourceUrl: "https://www.zoho.com/blog/general/security-notice.html"
cover: "https://covers.duarte.top/covers/20261231-zoho-engenharia-social-0853.jpg"
tipo: incidente
pais: global
tags: ["zoho", "engenharia-social", "vazamento", "saas", "fraude"]
---

**Em uma linha:** o invasor não precisou chegar aos aplicativos dos clientes; o cadastro comercial do fornecedor já tinha valor.

## O que aconteceu
A Zoho publicou em 30 de dezembro de 2026, e atualizou no dia 31, um aviso sobre um incidente com informações que mantém sobre seus clientes. Dois funcionários nos Estados Unidos, ambos em funções de contato direto com clientes, caíram em um golpe de engenharia social e entregaram suas credenciais da Zoho. O invasor usou o acesso para copiar registros da relação da empresa com os clientes.

O material pode incluir nome, cargo, e-mail, telefone, nome e endereço da empresa, detalhes de assinaturas, renovações, faturas, pagamentos e contratos, além do histórico de interações com vendas e suporte.

Segundo a Zoho, não foram expostos os dados armazenados nos aplicativos, números de cartão e de conta bancária nem credenciais, como hashes de senha e tokens. Clientes da ManageEngine e de outras marcas da Zoho Corp. não foram afetados, porque ficam em sistemas separados.

A empresa diz ter protegido as duas contas, avisado as autoridades policiais dos EUA e estar notificando os clientes afetados. O aviso não informa quantos são nem quando o acesso ocorreu. A investigação continua.

## Por que importa
Uma cobrança falsa que cita a fatura certa e a data real de renovação passa por muita conferência. A própria Zoho alerta para pedidos de pagamento em outra conta bancária. E o histórico de suporte costuma ser texto livre: saber que ele foi copiado não diz o que cada cliente escreveu ali.

## Leitura de risco
| Vetor | Evidência pública | Gravidade |
| --- | --- | --- |
| Credenciais de dois funcionários obtidas por engenharia social | Aviso da Zoho | Alta |
| Cópia de contatos, faturas, pagamentos e contratos | Aviso da Zoho | Alta |
| Golpes de cobrança com dados reais | Alerta da Zoho aos clientes | Alta |
| Total de afetados e data do acesso desconhecidos | Ausentes do aviso | Média |

## O que fazer nesta semana
1. Se a empresa é cliente da Zoho, avisar o financeiro e confirmar qualquer mudança de conta ou forma de pagamento por um contato já conhecido — dono: financeiro.
2. Levantar quais funções de atendimento e vendas conseguem consultar ou exportar a base inteira de clientes e reduzir esse alcance — dono: segurança e CRM.
3. Sinal de que funcionou: para cada conta de atendimento, a empresa sabe quantos registros ela alcança e recebe alerta de cópia em volume.
