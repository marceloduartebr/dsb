---
title: "Planejar: ferramenta de relatórios de terceiro expôs dados de planejadores financeiros"
description: "Invasor usou falha numa plataforma de fornecedor para copiar CEP, e-mail e senha cifrada de CFPs; datas do aviso e da resposta à imprensa não batem."
pubDate: 2026-12-18T17:05:00-03:00
sourceName: "Valor Investe"
sourceUrl: "https://valorinveste.globo.com/educacao-financeira/noticia/2026/12/17/dados-pessoais-de-planejadores-financeiros-certificados-sofrem-vazamento.ghtml"
cover: "https://covers.duarte.top/covers/20261218-planejar-vazamento-1400.jpg"
tipo: incidente
pais: br
tags: ["vazamento", "terceiros", "brasil", "lgpd", "servicos-financeiros"]
---

**Em uma linha:** o alcance do incidente foi o que a ferramenta do fornecedor conseguia ler, não o que ela precisava ler.

## O que aconteceu
A Associação Brasileira de Planejamento Financeiro (Planejar) enviou em 16 de dezembro de 2026 um e-mail aos planejadores financeiros certificados (CFP) informando que dados pessoais dos profissionais foram acessados sem autorização. Segundo a entidade, em 10 de dezembro ela identificou que uma pessoa não autorizada acessou uma ferramenta de relatórios fornecida por uma empresa, por meio de uma vulnerabilidade nessa plataforma, e a partir dela consultou e copiou parte dos dados guardados nos seus sistemas. Entre os dados estão CEP, e-mail e senha de acesso ao portal. Dados de clientes não foram afetados.

A Planejar diz ter bloqueado o acesso, desligado a ferramenta e iniciado investigação com apoio de empresa forense independente. Afirma que as senhas são guardadas cifradas, que a chave das cifras não foi acessada e que, ainda assim, pede a todos que redefinam a senha. Ao Valor Investe, a entidade disse que soube do incidente "em meados de novembro", que não identificou uso indevido das informações e que a ANPD foi comunicada.

## Por que importa
Ferramentas de relatórios e BI de terceiros costumam receber leitura ampla da base para gerar painéis e exportações, e raramente têm o escopo revisado. Uma falha no fornecedor vira acesso aos dados do cliente. A divergência entre as datas (meados de novembro e 10 de dezembro) também mostra como a linha do tempo de detecção pesa no prazo de comunicação à ANPD e aos titulares.

## Leitura de risco
| Vetor | Evidência pública | Gravidade |
| --- | --- | --- |
| Vulnerabilidade em plataforma de relatórios de fornecedor | Comunicado da Planejar citado pelo Valor Investe | Alta |
| Reuso de senha do portal em outros serviços | Planejar pede troca de senha onde ela se repete | Média |
| Phishing com dados reais dos CFPs | Alerta da própria entidade sobre mensagens falsas | Média |

## O que fazer nesta semana
1. Listar as ferramentas de relatórios e BI de terceiros com acesso a dados pessoais e os campos que cada uma lê — dono: DPO com o time de dados.
2. Reduzir o escopo dessas integrações ao mínimo necessário e exigir credencial própria e registro de consultas — dono: segurança e TI.
3. Sinal de que funcionou: para cada fornecedor, existe um mapa de campos acessíveis e um log que mostra quem consultou o quê.
