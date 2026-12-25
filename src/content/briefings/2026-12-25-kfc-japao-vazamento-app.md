---
title: "KFC Japão: até 17,45 milhões de cadastros expostos em serviço de análise de dados"
description: "O acesso ocorreu em um fornecedor de nuvem, e a lista de dados inclui o PIN do cartão pré-pago."
pubDate: 2026-12-25T17:02:29-03:00
sourceName: "KFC Japan"
sourceUrl: "https://www.kfc.co.jp/notices/5fVyQ8CSOOJSgO4T7r2qVP"
cover: "https://covers.duarte.top/covers/20261225-kfc-japao-vazamento-app-0755.jpg"
tipo: incidente
pais: global
tags: ["vazamento", "terceiros", "japao", "nuvem", "varejo"]
---

**Em uma linha:** o ambiente de análise de dados recebe cópias do cadastro de clientes e precisa do mesmo controle do sistema de origem, inclusive sobre quais campos chegam até ele.

## O que aconteceu
A KFC Japão informou em 23 de dezembro de 2026 que um terceiro acessou sem autorização o serviço de análise de dados em nuvem de um fornecedor. O acesso ocorreu em 18 de dezembro. No dia 19, constatou-se que houve operações de extração sobre dados pessoais de clientes.

O número de até 17,45 milhões corresponde aos cadastros do aplicativo que estão sob investigação. A empresa ressalta que a quantidade de pessoas afetadas ainda não está definida.

Os dados que podem ter saído são número de membro, nome, telefone, data de nascimento e número e PIN do KFC Card, o cartão pré-pago da rede. Para parte dos clientes, a lista inclui e-mail e identificadores dos programas de pontos Ponta e V. Dados de funcionários também podem ter sido expostos, com alcance em apuração.

A empresa afirma que não guarda números de cartão de crédito nem senhas de login. O caminho de acesso foi bloqueado, parte das funções do KFC Card foi suspensa e o caso foi comunicado à autoridade japonesa de proteção de dados. Pedidos no app e retiradas de Natal seguem normais.

## Por que importa
O comunicado coloca o PIN do cartão pré-pago entre os dados que podem ter saído do serviço de análise. A nota não explica por que esse campo estava ali nem se estava cifrado.

Ambientes de análise costumam receber tabelas inteiras, porque é mais simples do que escolher colunas. Quando isso acontece, um campo usado para autorizar pagamento passa a existir em um segundo lugar, com outro fornecedor e outras permissões.

## Leitura de risco
| Vetor | Evidência pública | Gravidade |
| --- | --- | --- |
| Fornecedor de análise em nuvem | Acesso não autorizado e extração em 18/12 | Crítica |
| Número e PIN do cartão pré-pago | Na lista de dados possivelmente expostos; funções suspensas | Alta |
| Golpes com nome, telefone e nascimento | Alerta da empresa sobre contatos falsos | Alta |
| Dados de funcionários | Exposição possível, alcance em apuração | Média |

## O que fazer nesta semana
1. Listar os campos que cada ferramenta de análise recebe e retirar PIN, senha e outros códigos de autorização — dono: engenharia de dados.
2. Revisar quem pode exportar em massa nesses serviços, com MFA e limite de volume — dono: segurança e dono da plataforma.
3. Confirmar com cada fornecedor em quanto tempo ele avisa sobre uma extração anormal — dono: gestão de terceiros.
4. Sinal de que funcionou: a empresa consegue dizer no mesmo dia quais campos e quantas pessoas estavam em cada serviço externo.
