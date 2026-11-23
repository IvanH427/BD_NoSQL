// Consulta Básica 1: Propiedades en San José con proyección de campos clave
db.Propiedades.find(
  { provincia: "san jose" },
  { _id: 0, titulo: 1, ubicacion: 1, precio_dolar: 1, dormitorios: 1 }
).limit(10);

// Consulta Básica 2: Propiedades con 2 o más garajes ordenadas por precio ascendente
db.Propiedades.find(
  { garajes: { $gte: 2 }, precio_dolar: { $gt: 0 } },
  { _id: 0, titulo: 1, provincia: 1, garajes: 1, precio_dolar: 1 }
).sort({ precio_dolar: 1 }).limit(10);

// Consulta Básica 3: Conteo de propiedades registradas en Heredia
db.Propiedades.countDocuments({ provincia: "heredia" });

// Consulta Avanzada 1
db.Propiedades.find(
  {
    provincia: { $in: ["heredia", "alajuela"] },
    precio_dolar: { $gte: 150000, $lte: 300000 },
    dormitorios: { $gte: 3 },
    baños: { $gte: 2 }
  },
  { _id: 0, titulo: 1, provincia: 1, ubicacion: 1, precio_dolar: 1, dormitorios: 1, baños: 1 }
).sort({ precio_dolar: 1 }).limit(10);

// Consulta Avanzada 2
db.Propiedades.find(
  { amenidades: { $all: ["piscina", "terraza"] } },
  { _id: 0, titulo: 1, provincia: 1, precio_dolar: 1, amenidades: 1 }
).limit(10);

// Consulta Avanzada 3
db.Propiedades.find(
  {
    $or: [
      { titulo: { $regex: /inversi[oó]n|condominio/i } },
      { descripcion: { $regex: /inversi[oó]n|condominio/i } }
    ],
    precio_dolar: { $gt: 0 }
  },
  { _id: 0, titulo: 1, provincia: 1, precio_dolar: 1, vendedor_contacto: 1 }
).limit(10);

//Creacion de indices

// 1. Índice compuesto
db.Propiedades.createIndex(
  { provincia: 1, precio_dolar: 1 },
  { name: "idx_provincia_precio_dolar" }
);

// 2. Índice Multikey sobre el arreglo amenidades
db.Propiedades.createIndex(
  { amenidades: 1 },
  { name: "idx_amenidades_multikey" }
);

// 3. Índice simple sobre vendedor_contacto para agrupaciones y filtros de agentes
db.Propiedades.createIndex(
  { vendedor_contacto: 1 },
  { name: "idx_vendedor_contacto" }
);

// 4. Índice de texto compuesto para búsquedas textuales en título y descripción
db.Propiedades.createIndex(
  { titulo: "text", descripcion: "text" },
  { name: "idx_texto_titulo_descripcion", default_language: "spanish" }
);
db.Propiedades.getIndexes();

//Agregacion de pipelines
// Pipelines 1 y 2: Precio promedio (CRC y USD) y cantidad de propiedades por provincia
db.Propiedades.aggregate([
  {
    $match: {
      provincia: { $nin: [null, "", "No información disponible"] },
      precio_dolar: { $gt: 0 }
    }
  },
  {
    $group: {
      _id: "$provincia",
      cantidad_propiedades: { $sum: 1 },
      precio_promedio_dolar: { $avg: "$precio_dolar" },
      precio_promedio_colon: { $avg: "$precio_colon" },
      precio_min_dolar: { $min: "$precio_dolar" },
      precio_max_dolar: { $max: "$precio_dolar" }
    }
  },
  {
    $project: {
      _id: 0,
      provincia: "$_id",
      cantidad_propiedades: 1,
      precio_promedio_dolar: { $round: ["$precio_promedio_dolar", 2] },
      precio_promedio_colon: { $round: ["$precio_promedio_colon", 2] },
      precio_min_dolar: 1,
      precio_max_dolar: 1
    }
  },
  { $sort: { cantidad_propiedades: -1 } }
]);
// Pipeline 3: Top 10 vendedores con mayor cantidad de propiedades y su ticket promedio
db.Propiedades.aggregate([
  {
    $match: {
      vendedor_contacto: { $nin: [null, "", "No información disponible"] }
    }
  },
  {
    $group: {
      _id: "$vendedor_contacto",
      cantidad_propiedades: { $sum: 1 },
      precio_promedio_dolar: { $avg: "$precio_dolar" }
    }
  },
  { $sort: { cantidad_propiedades: -1 } },
  { $limit: 10 },
  {
    $project: {
      _id: 0,
      vendedor: "$_id",
      cantidad_propiedades: 1,
      precio_promedio_dolar: { $round: ["$precio_promedio_dolar", 2] }
    }
  }
]);
// Pipeline 4: Amenidades más frecuentes en el mercado inmobiliario
db.Propiedades.aggregate([
  { $unwind: "$amenidades" },
  {
    $group: {
      _id: { $toLower: "$amenidades" },
      frecuencia: { $sum: 1 }
    }
  },
  { $sort: { frecuencia: -1 } },
  { $limit: 10 },
  {
    $project: {
      _id: 0,
      amenidad: "$_id",
      frecuencia: 1,
      porcentaje_mercado: {
        $round: [{ $multiply: [{ $divide: ["$frecuencia", 8585] }, 100] }, 2]
      }
    }
  }
]);
// Pipeline 5: Oportunidades de inversión (propiedades >= 25% por debajo del promedio de su provincia)
db.Propiedades.aggregate([
  {
    $match: {
      provincia: { $nin: [null, "", "No información disponible"] },
      precio_dolar: { $gt: 10000 }
    }
  },
  {
    $setWindowFields: {
      partitionBy: "$provincia",
      output: {
        promedio_provincia_usd: { $avg: "$precio_dolar" }
      }
    }
  },
  {
    $match: {
      $expr: {
        $lt: ["$precio_dolar", { $multiply: ["$promedio_provincia_usd", 0.75] }]
      }
    }
  },
  {
    $project: {
      _id: 0,
      titulo: 1,
      provincia: 1,
      ubicacion: 1,
      precio_dolar: 1,
      promedio_provincia_usd: { $round: ["$promedio_provincia_usd", 2] },
      descuento_porcentual: {
        $round: [
          {
            $multiply: [
              {
                $divide: [
                  { $subtract: ["$promedio_provincia_usd", "$precio_dolar"] },
                  "$promedio_provincia_usd"
                ]
              },
              100
            ]
          },
          2
        ]
      }
    }
  },
  { $sort: { descuento_porcentual: -1 } },
  { $limit: 10 }
]);