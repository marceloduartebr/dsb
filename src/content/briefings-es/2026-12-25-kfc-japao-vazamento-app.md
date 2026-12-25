---
title: "KFC Japón: hasta 17,45 millones de registros expuestos en un servicio de análisis de datos"
description: "El acceso ocurrió en un proveedor de nube, y la lista de datos incluye el PIN de la tarjeta prepago."
pubDate: 2026-12-25T17:02:29-03:00
sourceName: "KFC Japan"
sourceUrl: "https://www.kfc.co.jp/notices/5fVyQ8CSOOJSgO4T7r2qVP"
cover: "https://covers.duarte.top/covers/20261225-kfc-japao-vazamento-app-0755.jpg"
tipo: incidente
pais: global
tags: ["vazamento", "terceiros", "japao", "nuvem", "varejo"]
---

**En una línea:** el entorno de análisis de datos recibe copias del registro de clientes y necesita el mismo control que el sistema de origen, incluso sobre qué campos llegan hasta él.

## Qué ocurrió
KFC Japón informó el 23 de diciembre de 2026 que un tercero accedió sin autorización al servicio de análisis de datos en la nube de un proveedor. El acceso ocurrió el 18 de diciembre. El día 19 se constató que hubo operaciones de extracción sobre datos personales de clientes.

La cifra de hasta 17,45 millones corresponde a los registros de la aplicación que están bajo investigación. La empresa subraya que la cantidad de personas afectadas aún no está definida.

Los datos que pueden haber salido son número de miembro, nombre, teléfono, fecha de nacimiento y número y PIN de la KFC Card, la tarjeta prepago de la cadena. Para parte de los clientes, la lista incluye correo electrónico e identificadores de los programas de puntos Ponta y V. También pueden haber quedado expuestos datos de empleados, con alcance en investigación.

La empresa afirma que no guarda números de tarjeta de crédito ni contraseñas de inicio de sesión. La vía de acceso fue bloqueada, parte de las funciones de la KFC Card fue suspendida y el caso se comunicó a la autoridad japonesa de protección de datos. Los pedidos en la app y las recogidas de Navidad siguen con normalidad.

## Por qué importa
El comunicado sitúa el PIN de la tarjeta prepago entre los datos que pueden haber salido del servicio de análisis. La nota no explica por qué ese campo estaba allí ni si estaba cifrado.

Los entornos de análisis suelen recibir tablas enteras, porque es más sencillo que elegir columnas. Cuando eso ocurre, un campo usado para autorizar pagos pasa a existir en un segundo lugar, con otro proveedor y otros permisos.

## Lectura de riesgo
| Vector | Evidencia pública | Gravedad |
| --- | --- | --- |
| Proveedor de análisis en la nube | Acceso no autorizado y extracción el 18/12 | Crítica |
| Número y PIN de la tarjeta prepago | En la lista de datos posiblemente expuestos; funciones suspendidas | Alta |
| Estafas con nombre, teléfono y fecha de nacimiento | Alerta de la empresa sobre contactos falsos | Alta |
| Datos de empleados | Exposición posible, alcance en investigación | Media |

## Qué hacer esta semana
1. Enumerar los campos que recibe cada herramienta de análisis y retirar PIN, contraseñas y otros códigos de autorización — responsable: ingeniería de datos.
2. Revisar quién puede exportar en masa en esos servicios, con MFA y límite de volumen — responsable: seguridad y dueño de la plataforma.
3. Confirmar con cada proveedor en cuánto tiempo avisa de una extracción anómala — responsable: gestión de terceros.
4. Señal de que funcionó: la empresa puede decir el mismo día qué campos y cuántas personas había en cada servicio externo.
