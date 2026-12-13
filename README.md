# Análisis del mercado inmobiliario de Costa Rica con MongoDB

Proyecto académico de **Bases de Datos NoSQL** orientado a organizar, consultar y analizar información de anuncios de propiedades en venta en Costa Rica. Integra preparación de datos con Python, almacenamiento en MongoDB y consultas para identificar patrones y tendencias del mercado inmobiliario.

## Objetivo

Desarrollar una solución de análisis de datos que transforme información inmobiliaria semiestructurada en resultados útiles para explorar precios, ubicaciones y características de las propiedades.

## Flujo de trabajo

1. **Obtención de datos:** el conjunto de trabajo se originó a partir de anuncios de casas en venta publicados en Encuentra24.
2. **Preparación:** revisión exploratoria (EDA), tratamiento de valores faltantes, normalización de provincias, revisión de precios atípicos y transformación de amenidades.
3. **Almacenamiento:** carga de la información procesada en MongoDB y organización en colecciones para su consulta.
4. **Análisis:** uso de consultas, índices y pipelines de agregación para explorar indicadores y tendencias del mercado.
5. **Comunicación:** documentación de los procedimientos, hallazgos y visualizaciones del proyecto.

## Tecnologías utilizadas

- **Python y Google Colab:** exploración, limpieza y transformación de datos.
- **CSV:** formato intermedio durante la preparación.
- **MongoDB Atlas:** almacenamiento NoSQL.
- **MongoDB Compass:** exploración y administración de la base de datos.
- **PyMongo:** conexión entre Python y MongoDB.

## Organización del repositorio

- **Introducción:**  contexto académico, metodología y arquitectura del proyecto.
- **Datos utilizados:** descripción de la fuente de datos y sus características.
- **Estructura de base de datos:** documentación del diseño y organización de las colecciones en MongoDB.
- **Transformación_datos_inm.ipynb:** exploración, limpieza y transformación de los datos utilizando Python.
- **Análisis_datos_almancenados_mongodb.ipynb:** análisis de los datos almacenados en MongoDB.
consultas_indices_pipelines.js: consultas, índices y pipelines de agregación de MongoDB.
- **SC-609 PROYECTO FINAL_v2.pdf:** documento académico del proyecto final.
- **Notebooks (`.ipynb`):** procedimientos de preparación y análisis.
- **Scripts (`.js`):** consultas, índices y pipelines de MongoDB.
- **[DISCLAIMER.md](DISCLAIMER.md):** aviso sobre procedencia, condiciones y restricciones de uso de los datos.

## Datos y condiciones de uso

El proyecto trabajó con un conjunto de **8 585 registros de propiedades** provenientes de Encuentra24. **El conjunto de datos original no se distribuye ni está disponible para descarga en este repositorio.**

Este trabajo tiene fines exclusivamente académicos. La publicación del código y la documentación **no constituye una autorización para extraer, reproducir o redistribuir datos de Encuentra24**. Antes de realizar cualquier extracción, consulte sus [Términos y Condiciones](https://www.encuentra24.com/terms-cr) y obtenga la autorización correspondiente.

Consulte el archivo **[DISCLAIMER.md](DISCLAIMER.md)** para conocer el aviso completo.

## Reproducción del proyecto

El código se comparte con fines educativos y de consulta metodológica. Para ejecutar las partes que utilizan MongoDB Atlas se requieren una instancia y credenciales propias, configuradas de forma segura (por ejemplo, mediante los secretos de Google Colab). No se incluyen credenciales ni datos originales.

La reproducción íntegra de los resultados depende de disponer de datos obtenidos y utilizados con la autorización correspondiente.
