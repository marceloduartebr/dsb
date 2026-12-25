---
title: "MoneyGram pagará US$ 5 milhões por falha na redefinição de MFA pelo suporte"
description: "Regulador de Nova York conclui que impostores convenceram o suporte terceirizado a redefinir senhas e MFA de funcionários em 2024."
pubDate: 2026-12-25T08:32:25-03:00
sourceName: "NYDFS"
sourceUrl: "https://www.dfs.ny.gov/reports_and_publications/press_releases/pr20261223"
cover: "https://covers.duarte.top/covers/20261225-moneygram-multa-mfa-0755.jpg"
tipo: noticia
pais: us
tags: ["regulacao", "mfa", "terceiros", "estados-unidos"]
---

**Em uma linha:** o MFA existia, mas o processo para redefini-lo aceitava informações que um impostor podia descobrir.

## O que aconteceu

O Departamento de Serviços Financeiros de Nova York (NYDFS) anunciou em 23 de dezembro de 2026 que a MoneyGram Payment Services pagará multa de US$ 5 milhões por violações da regra de cibersegurança do estado (23 NYCRR Part 500).

Em setembro de 2024, um invasor se passou por funcionários e convenceu o suporte de TI a redefinir senhas e credenciais de MFA de várias contas. Depois, obteve acesso amplo aos sistemas e à rede interna, comprometeu contas com privilégios administrativos e extraiu informações de moradores de Nova York, incluindo números de Social Security.

O regulador apontou três falhas: procedimento deficiente de redefinição de MFA, política inadequada de avaliação de riscos e aplicação insuficiente da política de terceiros, sem avaliar o risco do fornecedor que prestava o suporte de TI.

Segundo o ComplexDiscovery, que analisou a ordem, a redefinição exigia o nome de usuário e dois de três dados: nome do gestor, e-mail ou telefone de contato. A ordem não informa quantas pessoas foram afetadas nem diz se a empresa admite as conclusões. Ao The Record, a MoneyGram disse estar satisfeita por ter resolvido o caso e que concluiu a remediação.

## Por que importa

O regulador tratou a redefinição pelo suporte como parte do próprio controle de MFA. Se a recuperação aceita apenas informações, o segundo fator deixa de existir para quem souber responder.

A decisão também reforça que contratar o suporte de um terceiro não transfere a responsabilidade: a multa é da empresa regulada.

## Leitura de risco

| Vetor | Evidência pública | Gravidade |
| --- | --- | --- |
| Engenharia social no suporte | Confirmada pelo NYDFS | Alta |
| Redefinição de MFA sem prova de posse | Procedimento considerado deficiente | Alta |
| Fornecedor de suporte sem avaliação de risco | Apontado pelo NYDFS | Alta |
| Extração de dados pessoais | Confirmada; total de afetados não informado | Alta |

## O que fazer nesta semana

1. Ligar para o próprio suporte e testar a redefinição de MFA de uma conta de teste — segurança.
2. Exigir prova de posse ou verificação por canal já cadastrado, com dupla aprovação para contas privilegiadas — identidade e acesso.
3. Incluir o fornecedor de suporte na avaliação de riscos, com registro e data — gestão de terceiros.
4. Sinal de que funcionou: nenhuma redefinição é concluída só com nome, e-mail, telefone ou nome do gestor.
