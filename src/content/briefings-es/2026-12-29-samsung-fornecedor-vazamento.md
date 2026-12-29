---
title: "Samsung: la llave de la nube estaba en el código del proveedor"
description: "Un certificado robado a un proveedor dio acceso a documentos de la división de chips durante tres días, y Corea del Sur abrió una investigación."
pubDate: 2026-12-29T17:04:32-03:00
sourceName: "Seoul Economic Daily"
sourceUrl: "https://en.sedaily.com/politics/2026/12/27/samsung-chip-staff-data-leaked-after-supplier-hacking"
cover: "https://covers.duarte.top/covers/20261228-samsung-fornecedor-vazamento-1436.jpg"
tipo: incidente
pais: global
tags: ["terceiros", "supply-chain", "credenciais", "coreia-do-sul"]
---

**En una línea:** un certificado válido, guardado en el repositorio de un proveedor, bastó para abrir una plataforma interna de Samsung.

## Qué ocurrió

Un proveedor de la división Device Solutions, responsable de los semiconductores de Samsung Electronics, sufrió la intrusión de su repositorio de código. El atacante obtuvo allí un certificado usado para acceder a sistemas de trabajo de Samsung y descargó archivos de una plataforma interna de intercambio de documentos, entre el 6 y el 8 de diciembre de 2026.

La información consta en material que la autoridad surcoreana de protección de datos (PIPC) entregó al diputado Kim Hyung-yeon. El caso también fue informado por [Reuters, en Valor Econômico](https://valor.globo.com/empresas/noticia/2026/12/28/ataque-a-fornecedor-da-samsung-viola-nuvem-da-empresa-e-vaza-dados-de-funcionrios.ghtml).

La filtración comunicada suma 1.625 registros:

- 975 números de celular, 145 de ellos acompañados del nombre;
- 642 teléfonos corporativos;
- siete nombres de agentes de atención;
- un ID de cuenta.

Las cifras cuentan registros, y puede haber repetición entre ellos, [según la prensa coreana](https://www.joongangenews.com/news/articleView.html?idxno=573697). El proveedor no fue identificado en los reportajes consultados.

| Fecha | Hecho |
| --- | --- |
| 6 a 8/12 | Descarga no autorizada de archivos |
| 9/12 | Samsung detecta la filtración, cambia y revoca certificados |
| 10/12 | Bloqueo de inicios de sesión desde IP externas |
| 11/12 | Comunicación a la autoridad |
| 23/12 | La PIPC abre una investigación |

La empresa también pasó a generar y guardar las claves de acceso internamente. A Reuters le dijo que espera el resultado de la investigación.

## Por qué importa

El volumen de datos es pequeño, pero el camino se repite en cualquier cadena de proveedores. Una credencial válida en un entorno de terceros hace que el acceso parezca legítimo.

La PIPC verificará si se cumplieron las obligaciones de protección. La ley surcoreana exige que la empresa supervise a los terceros que tratan datos personales en su nombre.

## Lectura de riesgo

| Vector | Evidencia pública | Gravedad |
| --- | --- | --- |
| Credencial en repositorio de terceros | Certificado obtenido en el código del proveedor | Alta |
| Acceso externo con certificado válido | El bloqueo de IP externas solo se aplicó el 10/12 | Alta |
| Estafas contra empleados | 145 celulares filtrados con nombre | Media |

## Qué hacer esta semana

1. Listar certificados y claves entregados a proveedores, con responsable, alcance y vigencia — Identidad y Compras.
2. Pedir a los proveedores críticos un escaneo de secretos en los repositorios y el cambio de lo que se encuentre — Gestión de Terceros.
3. Restringir por origen y dispositivo el uso de certificados en plataformas de documentos — Seguridad de la Nube.
4. Señal de que funcionó: un certificado de proveedor usado fuera del origen previsto se bloquea y genera una alerta.
