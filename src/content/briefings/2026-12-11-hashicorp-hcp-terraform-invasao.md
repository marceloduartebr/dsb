---
title: "HashiCorp suspende o HCP Terraform após invasão no ambiente de nuvem"
description: "Dois dias depois do roubo de chaves de release, a empresa tira do ar o serviço que guarda state files de clientes."
pubDate: 2026-12-11T17:05:00-03:00
sourceName: "BleepingComputer"
sourceUrl: "https://www.bleepingcomputer.com/news/security/hashicorp-confirms-terraform-cloud-breach-suspends-services/"
cover: "https://covers.duarte.top/covers/20261210-hashicorp-hcp-terraform-invasao-0801.jpg"
tipo: incidente
pais: global
tags: ["supply-chain", "hashicorp", "terraform", "nuvem", "segredos"]
---

**Em uma linha:** quando o serviço que guarda o state da infraestrutura é invadido, o segredo em texto claro vira o dado mais exposto.

## O que aconteceu
Em 9 de dezembro de 2026, a HashiCorp, empresa da IBM, suspendeu o HCP Terraform, versão hospedada do Terraform, depois de identificar acesso não autorizado ao ambiente de nuvem. A informação veio na atualização do boletim de segurança HCSEC-2026-64, relatada pelo BleepingComputer. A empresa não informou quando o acesso começou, se dados de clientes foram acessados nem quantos clientes foram afetados, e diz que vai notificar os atingidos. Instalações próprias e on-premises não foram afetadas.

O mesmo boletim cobre o incidente detectado em 5 de dezembro, em que duas contas de bot no GitHub foram usadas para extrair chaves de release, credenciais do serviço de assinatura e tokens de pelo menos seis repositórios. A HashiCorp não confirmou se os dois casos estão ligados. Segundo a empresa, a chave de assinatura principal não foi comprometida, não houve assinatura indevida entre 4 e 8 de dezembro e os releases de Vault, Terraform, Packer, Boundary, Consul e Nomad foram verificados.

## Por que importa
O HCP Terraform guarda state files e variáveis de workspaces. Esses arquivos descrevem a infraestrutura e com frequência carregam senhas, chaves de acesso e tokens de nuvem. A exposição não fica no fornecedor: ela chega às contas de nuvem de cada cliente.

## Leitura de risco
| Vetor | Evidência pública | Gravidade |
| --- | --- | --- |
| Acesso ao ambiente do HCP Terraform | Boletim HCSEC-2026-64 (9/12) | Alta |
| Segredos em state files e variáveis | Natureza do serviço; alcance não divulgado | Alta |
| Credenciais de CI e release roubadas | Mesmo boletim, caso de 5/12 | Alta |
| Pacotes adulterados | Empresa diz ter verificado releases e providers | Média |

## O que fazer nesta semana
1. Listar os segredos gravados em state files e variáveis dos workspaces do HCP Terraform e trocá-los, começando pelas credenciais de nuvem — dono: time de plataforma.
2. Revisar logs de acesso das contas de nuvem ligadas ao Terraform desde o início de dezembro e travar dependências com lock files — dono: SOC.
3. Sinal de que funcionou: nenhuma credencial em uso hoje que existia nos states antes de 9 de dezembro.
