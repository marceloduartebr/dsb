---
title: "NIST antecipa prazos e dá um ano para abandonar P-256 e Ed25519"
description: "Curvas elípticas menores que 384 bits ficam vetadas para novas assinaturas e chaves depois de 31 de dezembro de 2027."
pubDate: 2027-01-01T08:34:51-03:00
sourceName: "NIST"
sourceUrl: "https://csrc.nist.gov/News/2026/accelerating-cryptographic-algorithm-transition"
cover: "https://covers.duarte.top/covers/20261231-nist-criptografia-prazo-2027-1212.jpg"
tipo: noticia
pais: us
tags: ["criptografia", "pos-quantica", "regulacao", "estados-unidos"]
---

**Em uma linha:** o prazo para trocar parte da criptografia mais usada caiu para um ano, e o primeiro passo é saber onde ela está.

## O que aconteceu
O NIST, órgão de padrões dos Estados Unidos, publicou em 30 de dezembro de 2026 um novo cronograma para abandonar algoritmos de chave pública vulneráveis à computação quântica. As datas substituem as do SP 800-131A e do NIST IR 8547.

- **Agora:** curvas elípticas menores que 384 bits, como P-256 e Ed25519, entram em descontinuação, com recomendação de migrar já. Diffie-Hellman com parâmetros do tipo FIPS 186 fica vetado para novas chaves.
- **Após 31/12/2027:** essas curvas ficam vetadas, exceto para verificar assinaturas antigas e recuperar chaves de informação já protegida.
- **Após 31/12/2028:** RSA e curvas de 384 bits ou mais entram em descontinuação.
- **Após 31/12/2032:** a previsão é vetar de forma geral os algoritmos vulneráveis.

No mesmo dia, NSA, CISA, NIST e outros órgãos divulgaram uma declaração conjunta. Segundo o The Hacker News, ela pede mitigação imediata de DSA, de grupos antigos de Diffie-Hellman (22, 23 e 24 do IKE) e de criptografia baseada em emparelhamento de curvas, e atribui o risco a descobertas matemáticas de laboratórios de IA dos EUA. Os textos não identificam os laboratórios nem citam ataque a sistemas em uso.

O NCSC, do Reino Unido, disse que a atualização não muda sua posição e manteve 1º de janeiro de 2031 como meta para as ações de maior prioridade.

## Por que importa
P-256 e Ed25519 aparecem em certificados, chaves SSH, tokens e assinatura de software. O cronograma vale como referência para o governo dos EUA e tende a chegar a fornecedores e contratos de outros países.

A ordem da migração depende do dado. Informação que precisa continuar sigilosa por dez anos pode ser copiada hoje e decifrada depois, e por isso vem antes de um sistema com dados de vida curta.

## Leitura de risco
| Vetor | Evidência pública | Gravidade |
| --- | --- | --- |
| DSA, DH antigo e emparelhamento de curvas | Declaração conjunta pede mitigação imediata | Alta |
| P-256 e Ed25519 em uso amplo | Cronograma do NIST, veto após 2027 | Alta |
| Ataque prático a sistemas em uso | Nenhum citado pelos órgãos | Baixa hoje |

## O que fazer nesta semana
1. Inventariar onde há P-256, Ed25519, DSA e grupos 22 a 24 do IKE: certificados, VPN, SSH, tokens e assinatura de código — dono: segurança e infraestrutura.
2. Cruzar esse inventário com os dados que precisam de sigilo longo e cobrar dos fornecedores o plano para ML-KEM e ML-DSA — dono: arquitetura e compras.
3. Sinal de que funcionou: existe uma lista de sistemas ordenada pela vida útil do dado, com responsável e data de troca.
