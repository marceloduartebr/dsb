---
title: "Vox informa extração de dados de afiliados por meio de fornecedor e ainda apura quais campos foram atingidos"
description: "Arquivo interno de coordenação territorial pode revelar a função de cada pessoa no partido; a AEPD foi notificada."
pubDate: 2026-12-07T08:35:00-03:00
sourceName: "El Plural"
sourceUrl: "https://elplural.com/politica/espana/vox-denuncia-haber-sido-victima-hackeo-afecta-datos-personales-afiliados_806387102"
cover: "https://covers.duarte.top/covers/20261205-vox-fornecedor-vazamento-0803.jpg"
tipo: incidente
pais: eu
tags: ["gdpr", "terceiros", "espanha", "dados-sensiveis"]
---

**Em uma linha:** um arquivo operacional compartilhado com fornecedor guardava dado de categoria especial, e o controlador ainda não sabe quais campos saíram.

## O que aconteceu
Em 4 de dezembro de 2026, o partido espanhol Vox enviou mensagem aos afiliados, revelada pelo El País, sobre um incidente de segurança ocorrido por meio de um de seus fornecedores, com extração não autorizada de dados de um arquivo interno de coordenação territorial. O partido diz que ainda está identificando os campos afetados, que a informação pode revelar o papel do destinatário na organização e ser usada em comunicações fraudulentas, e que comunicou o caso à AEPD e às autoridades competentes. O fornecedor não foi identificado e não há número de pessoas afetadas.

## Por que importa
Filiação ou função em partido político é dado de categoria especial (art. 9 do GDPR). Diferente de uma senha, não pode ser trocada, e a exposição abre espaço para phishing direcionado, assédio e pressão. Arquivos de coordenação, planilhas e listas operacionais costumam ficar fora do inventário de dados sensíveis.

## Leitura de risco
| Vetor | Evidência pública | Gravidade |
| --- | --- | --- |
| Fornecedor com acesso a arquivo interno | Mensagem do partido aos afiliados | Alta |
| Dado de categoria especial (filiação/função política) | Natureza do arquivo de coordenação | Alta |
| Uso dos dados em comunicações fraudulentas | Alerta do próprio partido | Média |

## O que fazer nesta semana
1. Mapear planilhas e arquivos operacionais compartilhados com terceiros que contenham dados de categoria especial — dono: DPO.
2. Revisar o acesso de fornecedores a esses arquivos e o registro de quem baixou o quê — dono: segurança.
3. Sinal de que funcionou: diante de um incidente, você consegue dizer em horas quais campos e quantos titulares havia no arquivo.
