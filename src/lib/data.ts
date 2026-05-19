/**
 * Datos maestros temporada 25-26 · Produce First.
 * Una sola fuente de verdad para todas las pantallas.
 * Valores extraídos del Excel maestro temporada 25-26 (cierre parcial 14-may-2026).
 */

// =========================================================================
// CLIENTES
// =========================================================================
export type ModalidadCliente = "comision" | "precio-fijo" | "mixto";

export type Cliente = {
  id: string;
  nombre: string;
  ciudad: string;
  pais: "USA" | "CAN" | "MEX";
  cajas: number;
  ingresoUsd: number;
  precioPromedio: number;
  modalidad: ModalidadCliente;
  notas?: string;
};

export const CLIENTES: Cliente[] = [
  { id: "greenleaf", nombre: "Greenleaf Produce", ciudad: "NY", pais: "USA", cajas: 98515, ingresoUsd: 1252035, precioPromedio: 12.71, modalidad: "comision" },
  { id: "grubmarket", nombre: "Grubmarket", ciudad: "Brooklyn NY", pais: "USA", cajas: 74743, ingresoUsd: 1085476, precioPromedio: 14.52, modalidad: "comision" },
  { id: "fresh-direct", nombre: "Fresh Direct", ciudad: "Vancouver", pais: "CAN", cajas: 55986, ingresoUsd: 793558, precioPromedio: 14.17, modalidad: "comision" },
  { id: "tay-shing", nombre: "Tay Shing", ciudad: "Markham", pais: "CAN", cajas: 50085, ingresoUsd: 679139, precioPromedio: 13.56, modalidad: "comision" },
  { id: "manley", nombre: "Manley Sales", ciudad: "Scarborough", pais: "CAN", cajas: 42478, ingresoUsd: 519918, precioPromedio: 12.24, modalidad: "comision" },
  { id: "yw", nombre: "YW International", ciudad: "Los Angeles", pais: "USA", cajas: 36306, ingresoUsd: 540240, precioPromedio: 14.88, modalidad: "comision" },
  { id: "trudeau", nombre: "Trudeau Farms", ciudad: "Toronto", pais: "CAN", cajas: 25389, ingresoUsd: 305998, precioPromedio: 12.05, modalidad: "comision" },
  { id: "lucky-taro", nombre: "Lucky Taro", ciudad: "Vernon CA", pais: "USA", cajas: 16821, ingresoUsd: 263804, precioPromedio: 15.68, modalidad: "comision" },
  { id: "harvest-best", nombre: "Harvest Best", ciudad: "San Antonio TX", pais: "USA", cajas: 13065, ingresoUsd: 110394, precioPromedio: 8.45, modalidad: "comision" },
  { id: "hj-produce", nombre: "HJ Produce West", ciudad: "Richmond BC", pais: "CAN", cajas: 6190, ingresoUsd: 106926, precioPromedio: 17.27, modalidad: "comision", notas: "Pérdida productor YTD en Coliflor" },
  { id: "world-variety", nombre: "World Variety", ciudad: "—", pais: "USA", cajas: 3884, ingresoUsd: 0, precioPromedio: 0, modalidad: "comision", notas: "★ Anomalía: ingreso $0 reportado" },
  { id: "babia", nombre: "Babia", ciudad: "Querétaro", pais: "MEX", cajas: 1165, ingresoUsd: 15976, precioPromedio: 13.71, modalidad: "comision" },
  { id: "fortune", nombre: "Fortune Growers", ciudad: "—", pais: "USA", cajas: 1033, ingresoUsd: 15262, precioPromedio: 14.77, modalidad: "comision" },
  { id: "ofc", nombre: "OFC Distribution", ciudad: "—", pais: "USA", cajas: 651, ingresoUsd: 10632, precioPromedio: 16.33, modalidad: "comision" },
  { id: "peakopia", nombre: "Peakopia", ciudad: "—", pais: "USA", cajas: 90, ingresoUsd: 1350, precioPromedio: 15.00, modalidad: "comision" },
];

// =========================================================================
// PRODUCTORES
// =========================================================================
export type ModalidadProductor = "comision" | "precio-fijo";

export type Productor = {
  id: string;
  nombre: string;
  responsable: string;
  cajas: number;
  modalidad: ModalidadProductor;
  capacidadHa?: number;
  especializacion?: string[];
  notas?: string;
};

export const PRODUCTORES: Productor[] = [
  { id: "daily-veggies", nombre: "Daily Veggies", responsable: "Efren Hernández", cajas: 147467, modalidad: "comision", capacidadHa: 42, especializacion: ["Bok Choy", "Shanghai Mieu", "Choy Mieu"] },
  { id: "jav", nombre: "Agricola JAV", responsable: "Raul Monter", cajas: 93839, modalidad: "comision", capacidadHa: 28, especializacion: ["Shanghai Bok", "Napa", "Baby Napa"] },
  { id: "zermeno", nombre: "Daniel Zermeño", responsable: "Cristóbal Loza", cajas: 81601, modalidad: "comision", capacidadHa: 24, especializacion: ["Coliflor China", "Celtuce", "Baby Bok"] },
  { id: "fgarcia", nombre: "Fernando García", responsable: "Fernando Tips", cajas: 48075, modalidad: "precio-fijo", capacidadHa: 18, especializacion: ["Snow Pea Tips"], notas: "Único productor precio fijo · $180/unidad" },
  { id: "plantisano", nombre: "Plantisano", responsable: "Ismael Padilla", cajas: 12822, modalidad: "comision", capacidadHa: 6, especializacion: ["Baby Bok", "Mini Napa"] },
  { id: "agrijiusa", nombre: "Agrijiusa", responsable: "Alejandro Jimenez", cajas: 11365, modalidad: "comision", capacidadHa: 5, especializacion: ["Flat Cabbage", "Big Bok"] },
  { id: "mafe", nombre: "MAFE Farms", responsable: "María Esther Rivas", cajas: 6820, modalidad: "comision", capacidadHa: 3, especializacion: ["Choy Mieu", "Shanghai Mieu"] },
  { id: "efw", nombre: "EFW", responsable: "—", cajas: 2688, modalidad: "comision", capacidadHa: 2, especializacion: ["Bok Choy"] },
  { id: "mandujano", nombre: "Julio Cesar Mandujano", responsable: "Julio Cesar", cajas: 1531, modalidad: "comision", capacidadHa: 1, especializacion: ["Celtuce"] },
  { id: "san-francisco", nombre: "Agro San Francisco / Horticola El Tablón", responsable: "—", cajas: 0, modalidad: "comision", capacidadHa: 4, especializacion: ["—"], notas: "Pendiente activar 26-27" },
];

// =========================================================================
// PRODUCTOS
// =========================================================================
export type Producto = {
  id: string;
  nombre: string;
  cajas: number;
  precioPromedio: number;
  anticipoUsdPorCaja: number;
  modalidad: ModalidadProductor;
};

export const PRODUCTOS: Producto[] = [
  { id: "coliflor", nombre: "Chinese Cauliflower (Coliflor)", cajas: 61174, precioPromedio: 14.14, anticipoUsdPorCaja: 4.5, modalidad: "comision" },
  { id: "shanghai-mieu", nombre: "Shanghai Mieu", cajas: 58028, precioPromedio: 14.08, anticipoUsdPorCaja: 4.0, modalidad: "comision" },
  { id: "shanghai-bok", nombre: "Shanghai Bok Choy", cajas: 52489, precioPromedio: 12.05, anticipoUsdPorCaja: 3.5, modalidad: "comision" },
  { id: "snow-pea-tips", nombre: "Snow Pea Tips", cajas: 48355, precioPromedio: 13.48, anticipoUsdPorCaja: 180, modalidad: "precio-fijo" },
  { id: "baby-napa", nombre: "Baby Napa", cajas: 41626, precioPromedio: 11.09, anticipoUsdPorCaja: 3.0, modalidad: "comision" },
  { id: "celtuce", nombre: "Celtuce", cajas: 34964, precioPromedio: 16.50, anticipoUsdPorCaja: 4.5, modalidad: "comision" },
  { id: "baby-bok", nombre: "Baby Bok Choy", cajas: 32643, precioPromedio: 14.20, anticipoUsdPorCaja: 3.5, modalidad: "comision" },
  { id: "bok-choy-mieu", nombre: "Bok Choy Mieu", cajas: 30309, precioPromedio: 13.45, anticipoUsdPorCaja: 4.0, modalidad: "comision" },
  { id: "mini-napa", nombre: "Mini Napa", cajas: 12793, precioPromedio: 10.52, anticipoUsdPorCaja: 3.0, modalidad: "comision" },
  { id: "flat-cabbage", nombre: "Flat Cabbage", cajas: 10469, precioPromedio: 15.78, anticipoUsdPorCaja: 3.0, modalidad: "comision" },
  { id: "napa", nombre: "Napa", cajas: 10069, precioPromedio: 13.60, anticipoUsdPorCaja: 3.0, modalidad: "comision" },
  { id: "big-bok", nombre: "Big Bok Choy", cajas: 6233, precioPromedio: 11.45, anticipoUsdPorCaja: 3.0, modalidad: "comision" },
  { id: "choy-mieu", nombre: "Choy Mieu", cajas: 5400, precioPromedio: 13.10, anticipoUsdPorCaja: 4.0, modalidad: "comision" },
];

// =========================================================================
// ANTICIPOS AL PRODUCTOR (día 7)
// =========================================================================
export const ANTICIPOS_USD_POR_CAJA: Record<string, number> = {
  "Napa": 3.0,
  "Baby Napa": 3.0,
  "Mini Napa": 3.0,
  "Big Bok Choy": 3.0,
  "Flat Cabbage": 3.0,
  "Shanghai Bok Choy": 3.5,
  "Baby Bok Choy": 3.5,
  "Choy Mieu": 4.0,
  "Bok Choy Mieu": 4.0,
  "Shanghai Mieu": 4.0,
  "Celtuce": 4.5,
  "Coliflor China": 4.5,
  "Chinese Cauliflower (Coliflor)": 4.5,
  "Snow Pea Tips": 180.0, // precio fijo por unidad — Fernando García
};

// =========================================================================
// ESTACIONALIDAD 26-27
// =========================================================================
export type RangoEstacional = {
  rango: string;
  pct: number;
  etiqueta: string;
};

export const ESTACIONALIDAD_26_27: RangoEstacional[] = [
  { rango: "Octubre 2026", pct: 30, etiqueta: "Arranque" },
  { rango: "1 nov – 19 ene", pct: 100, etiqueta: "Régimen normal" },
  { rango: "20 ene – 1 feb", pct: 200, etiqueta: "Pico CNY (6 feb 2027)" },
  { rango: "2 feb – 30 mar", pct: 50, etiqueta: "Post-CNY" },
  { rango: "1 abr – 30 abr", pct: 80, etiqueta: "Recuperación" },
  { rango: "1 may – 30 may", pct: 100, etiqueta: "Cierre temporada" },
];

// =========================================================================
// COSTOS PASS-THROUGH POR EMBARQUE
// =========================================================================
export const COSTOS_PASSTHROUGH = {
  arevaloUsdMin: 327,
  arevaloUsdMax: 625,
  arevaloUsdTipico: 388, // promedio del rango $365-412
  gestionAduanalMxFijo: 1392,
  totalTipicoUsdMin: 1757,
  totalTipicoUsdMax: 2017,
} as const;

// =========================================================================
// KPIs YTD (14 mayo 2026)
// =========================================================================
export const KPIS_YTD = {
  fechaCorte: "2026-05-14",
  cajasEmbarcadas: 18420,
  cajasMetaTemporada: 25946, // 18420 / 0.71
  pctTemporada: 71,
  variacionVsTemporadaAnterior: 12, // %
  ingresoBrutoUsd: 742000,
  variacionVsPresupuestoUsd: 8000,
  cobranzaPendienteUsd: 184000,
  facturasPendientes: 12,
  facturasVencidas: 3,
  embarquesSemana: 9,
  embarquesHoy: 2,
  embarquesViernes: 3,
  embarquesSabado: 4,
} as const;

// =========================================================================
// FLUJO DE CAJA · proyección 12 semanas (semana 20-31 · may-jul 2026)
// Cifras en miles de MXN. Saldo inicial $850K MXN.
// =========================================================================
export type SemanaFlujo = {
  semana: number;
  rangoFechas: string;
  cobrosMxn: number;
  pagosMxn: number;
  netoMxn: number;
  saldoMxn: number;
  alertas?: string;
};

export const FLUJO_CAJA_12SEM: SemanaFlujo[] = [
  { semana: 20, rangoFechas: "12-17 may", cobrosMxn: 620, pagosMxn: 540, netoMxn: 80, saldoMxn: 930 },
  { semana: 21, rangoFechas: "18-24 may", cobrosMxn: 580, pagosMxn: 510, netoMxn: 70, saldoMxn: 1000 },
  { semana: 22, rangoFechas: "25-31 may", cobrosMxn: 540, pagosMxn: 530, netoMxn: 10, saldoMxn: 1010 },
  { semana: 23, rangoFechas: "1-7 jun", cobrosMxn: 480, pagosMxn: 590, netoMxn: -110, saldoMxn: 900 },
  { semana: 24, rangoFechas: "8-14 jun", cobrosMxn: 420, pagosMxn: 560, netoMxn: -140, saldoMxn: 760 },
  { semana: 25, rangoFechas: "15-21 jun", cobrosMxn: 380, pagosMxn: 520, netoMxn: -140, saldoMxn: 620 },
  { semana: 26, rangoFechas: "22-28 jun", cobrosMxn: 360, pagosMxn: 490, netoMxn: -130, saldoMxn: 490 },
  { semana: 27, rangoFechas: "29 jun – 5 jul", cobrosMxn: 340, pagosMxn: 470, netoMxn: -130, saldoMxn: 360 },
  { semana: 28, rangoFechas: "6-12 jul", cobrosMxn: 320, pagosMxn: 440, netoMxn: -120, saldoMxn: 240 },
  { semana: 29, rangoFechas: "13-19 jul", cobrosMxn: 290, pagosMxn: 420, netoMxn: -130, saldoMxn: 110 },
  { semana: 30, rangoFechas: "20-26 jul", cobrosMxn: 280, pagosMxn: 400, netoMxn: -120, saldoMxn: -10, alertas: "Saldo bajo umbral mínimo" },
  { semana: 31, rangoFechas: "27 jul – 2 ago", cobrosMxn: 260, pagosMxn: 408, netoMxn: -148, saldoMxn: -158, alertas: "Hueco crítico $148K MXN" },
];

// =========================================================================
// PAGOS DEL VIERNES · 16 mayo 2026 (categorización AI)
// =========================================================================
export type Prioridad = "P1" | "P2" | "P3";

export type FacturaPago = {
  id: string;
  proveedor: string;
  concepto: string;
  montoMxn: number;
  vencimiento: string;
  prioridad: Prioridad;
  razonAi: string;
};

export const PAGOS_VIERNES_16MAY: FacturaPago[] = [
  // P1 — críticos
  { id: "F-2389", proveedor: "CFE", concepto: "Energía empaque mar-abr", montoMxn: 84500, vencimiento: "16 may", prioridad: "P1", razonAi: "Corte servicio en 48h · planta operativa" },
  { id: "F-2401", proveedor: "Daniel Zermeño", concepto: "Liquidación cosecha sem 18-19", montoMxn: 312800, vencimiento: "16 may", prioridad: "P1", razonAi: "Productor crítico · 81K cj/temporada · evitar fricción" },
  { id: "F-2412", proveedor: "Fernando García", concepto: "Anticipo Snow Pea Tips lote 34", montoMxn: 198400, vencimiento: "16 may", prioridad: "P1", razonAi: "Precio fijo · cláusula contrato puntual" },
  { id: "F-2418", proveedor: "Arevalo Customs", concepto: "Aduana embarques 12-14 may", montoMxn: 28900, vencimiento: "17 may", prioridad: "P1", razonAi: "Retiene liberación próximos embarques" },

  // P2 — importantes
  { id: "F-2374", proveedor: "Daily Veggies", concepto: "Liquidación cosecha sem 17", montoMxn: 487200, vencimiento: "23 may", prioridad: "P2", razonAi: "Productor #1 · negociable +7 días sin fricción" },
  { id: "F-2395", proveedor: "Transportes Sureste", concepto: "Fletes 3 camiones sem 18", montoMxn: 67200, vencimiento: "20 may", prioridad: "P2", razonAi: "Relación estable · acepta extender" },
  { id: "F-2407", proveedor: "Empaque Bajío", concepto: "Cajas pedido OC-118", montoMxn: 142500, vencimiento: "22 may", prioridad: "P2", razonAi: "30 días crédito · pagar antes de OC-119" },
  { id: "F-2419", proveedor: "Gestión Aduanal MX", concepto: "Honorarios marzo", montoMxn: 24800, vencimiento: "25 may", prioridad: "P2", razonAi: "Sin penalización por demora corta" },

  // P3 — diferibles
  { id: "F-2350", proveedor: "Papelería Norte", concepto: "Insumos oficina abril", montoMxn: 4200, vencimiento: "1 jun", prioridad: "P3", razonAi: "Monto bajo · proveedor flexible" },
  { id: "F-2382", proveedor: "Telmex", concepto: "Internet planta + oficina", montoMxn: 8600, vencimiento: "28 may", prioridad: "P3", razonAi: "Corte solo después de 60 días" },
  { id: "F-2390", proveedor: "Limpieza Industrial PF", concepto: "Servicios abril", montoMxn: 18400, vencimiento: "30 may", prioridad: "P3", razonAi: "Diferible 15 días sin impacto" },
];

// =========================================================================
// PLANIFICADOR AI v3 · pico CNY (22 embarques ejemplo · 1-7 feb 2027)
// =========================================================================
export type DiaPlanificador = {
  fecha: string;
  diaSemana: string;
  cajas: number;
  embarques: number;
  camiones: number;
  destinosPrincipales: string;
};

export const PLANIFICADOR_PICO_CNY: DiaPlanificador[] = [
  { fecha: "1 feb", diaSemana: "Lun", cajas: 8200, embarques: 3, camiones: 3, destinosPrincipales: "Greenleaf, Grubmarket" },
  { fecha: "2 feb", diaSemana: "Mar", cajas: 9100, embarques: 4, camiones: 4, destinosPrincipales: "Fresh Direct, Tay Shing" },
  { fecha: "3 feb", diaSemana: "Mié", cajas: 8800, embarques: 3, camiones: 3, destinosPrincipales: "YW Intl, Manley" },
  { fecha: "4 feb", diaSemana: "Jue", cajas: 9400, embarques: 4, camiones: 4, destinosPrincipales: "Greenleaf, Lucky Taro" },
  { fecha: "5 feb", diaSemana: "Vie", cajas: 7600, embarques: 3, camiones: 3, destinosPrincipales: "Trudeau, HJ Produce" },
  { fecha: "6 feb", diaSemana: "Sáb", cajas: 5200, embarques: 2, camiones: 2, destinosPrincipales: "Grubmarket" },
  { fecha: "7 feb", diaSemana: "Dom", cajas: 3800, embarques: 3, camiones: 3, destinosPrincipales: "Fresh Direct" },
];

// =========================================================================
// NDVI + CLIMA · lotes monitoreados
// =========================================================================
export type LoteNdvi = {
  id: string;
  productor: string;
  lote: string;
  cultivo: string;
  hectareas: number;
  ndvi: number; // 0.0 – 1.0
  ndviDelta: number; // % vs semana anterior
  estado: "saludable" | "alerta" | "critico";
  lat: number;
  lng: number;
  fechaSiembra: string;
  diasCultivo: number;
};

export const LOTES_NDVI: LoteNdvi[] = [
  { id: "L-101", productor: "Daily Veggies", lote: "DV-A1", cultivo: "Bok Choy", hectareas: 4.2, ndvi: 0.78, ndviDelta: 2.1, estado: "saludable", lat: 20.7144, lng: -101.2018, fechaSiembra: "2026-04-12", diasCultivo: 32 },
  { id: "L-102", productor: "Daily Veggies", lote: "DV-A2", cultivo: "Shanghai Mieu", hectareas: 3.5, ndvi: 0.74, ndviDelta: 0.8, estado: "saludable", lat: 20.7152, lng: -101.2010, fechaSiembra: "2026-04-15", diasCultivo: 29 },
  { id: "L-103", productor: "Agricola JAV", lote: "JAV-S3", cultivo: "Shanghai Bok", hectareas: 5.1, ndvi: 0.62, ndviDelta: -5.4, estado: "alerta", lat: 20.6892, lng: -101.1875, fechaSiembra: "2026-04-08", diasCultivo: 36 },
  { id: "L-104", productor: "Agricola JAV", lote: "JAV-S4", cultivo: "Napa", hectareas: 3.8, ndvi: 0.71, ndviDelta: 1.2, estado: "saludable", lat: 20.6905, lng: -101.1860, fechaSiembra: "2026-04-10", diasCultivo: 34 },
  { id: "L-105", productor: "Daniel Zermeño", lote: "DZ-N2", cultivo: "Coliflor China", hectareas: 2.9, ndvi: 0.45, ndviDelta: -12.6, estado: "critico", lat: 20.7320, lng: -101.2240, fechaSiembra: "2026-03-28", diasCultivo: 47 },
  { id: "L-106", productor: "Daniel Zermeño", lote: "DZ-N3", cultivo: "Celtuce", hectareas: 3.4, ndvi: 0.76, ndviDelta: 1.5, estado: "saludable", lat: 20.7335, lng: -101.2230, fechaSiembra: "2026-04-05", diasCultivo: 39 },
  { id: "L-107", productor: "Fernando García", lote: "FG-T1", cultivo: "Snow Pea Tips", hectareas: 6.2, ndvi: 0.81, ndviDelta: 0.4, estado: "saludable", lat: 20.6710, lng: -101.1980, fechaSiembra: "2026-04-02", diasCultivo: 42 },
  { id: "L-108", productor: "Plantisano", lote: "PL-B5", cultivo: "Baby Bok", hectareas: 2.1, ndvi: 0.58, ndviDelta: -3.2, estado: "alerta", lat: 20.7440, lng: -101.1740, fechaSiembra: "2026-04-18", diasCultivo: 26 },
];

// =========================================================================
// SEMILLAS · proveedores + lead times
// =========================================================================
export type ProveedorSemilla = "Agrohaitai" | "Tainong" | "Otro";

export type OrdenSemilla = {
  id: string;
  proveedor: ProveedorSemilla;
  variedad: string;
  cantidadKg: number;
  costoUsd: number;
  fechaEmision: string;
  fechaSiembra: string;
  leadTimeDias: number;
  estado: "programada" | "emitida" | "en-transito" | "recibida";
};

export const ORDENES_SEMILLA: OrdenSemilla[] = [
  { id: "OS-301", proveedor: "Agrohaitai", variedad: "Shanghai Bok F1 Premier", cantidadKg: 12, costoUsd: 2880, fechaEmision: "2026-06-15", fechaSiembra: "2026-09-01", leadTimeDias: 60, estado: "programada" },
  { id: "OS-302", proveedor: "Agrohaitai", variedad: "Baby Bok Choy F1 Mei Qing", cantidadKg: 8, costoUsd: 1920, fechaEmision: "2026-06-15", fechaSiembra: "2026-09-01", leadTimeDias: 60, estado: "programada" },
  { id: "OS-303", proveedor: "Tainong", variedad: "Coliflor China White Caress", cantidadKg: 5, costoUsd: 2150, fechaEmision: "2026-06-22", fechaSiembra: "2026-09-08", leadTimeDias: 55, estado: "programada" },
  { id: "OS-304", proveedor: "Tainong", variedad: "Celtuce Green Stem", cantidadKg: 4, costoUsd: 1640, fechaEmision: "2026-06-22", fechaSiembra: "2026-09-08", leadTimeDias: 55, estado: "programada" },
  { id: "OS-305", proveedor: "Agrohaitai", variedad: "Shanghai Mieu F1", cantidadKg: 10, costoUsd: 2300, fechaEmision: "2026-07-01", fechaSiembra: "2026-09-15", leadTimeDias: 55, estado: "programada" },
  { id: "OS-306", proveedor: "Agrohaitai", variedad: "Napa Hybrid Yellow Heart", cantidadKg: 7, costoUsd: 1820, fechaEmision: "2026-07-01", fechaSiembra: "2026-09-15", leadTimeDias: 55, estado: "programada" },
  { id: "OS-307", proveedor: "Tainong", variedad: "Snow Pea Tips Local", cantidadKg: 18, costoUsd: 4320, fechaEmision: "2026-07-10", fechaSiembra: "2026-09-22", leadTimeDias: 50, estado: "programada" },
  { id: "OS-308", proveedor: "Agrohaitai", variedad: "Flat Cabbage Tatsoi", cantidadKg: 3, costoUsd: 840, fechaEmision: "2026-07-15", fechaSiembra: "2026-09-28", leadTimeDias: 50, estado: "programada" },
];

// =========================================================================
// PLAN MATERIAL EMPAQUE · 3 olas
// =========================================================================
export type OlaMaterial = {
  ola: 1 | 2 | 3;
  fechaEmision: string;
  fechaEntrega: string;
  pctTemporada: number;
  descripcion: string;
};

export const OLAS_MATERIAL: OlaMaterial[] = [
  { ola: 1, fechaEmision: "2026-08-10", fechaEntrega: "2026-09-05", pctTemporada: 35, descripcion: "Arranque temporada · cubre oct-nov" },
  { ola: 2, fechaEmision: "2026-10-15", fechaEntrega: "2026-11-08", pctTemporada: 50, descripcion: "Pico CNY + régimen normal · cubre dic-feb" },
  { ola: 3, fechaEmision: "2026-12-15", fechaEntrega: "2027-01-10", pctTemporada: 15, descripcion: "Cierre temporada · cubre mar-may" },
];

export type OcMaterial = {
  id: string;
  ola: 1 | 2 | 3;
  proveedor: string;
  concepto: string;
  cantidad: number;
  unidad: string;
  montoUsd: number;
};

export const OCS_MATERIAL: OcMaterial[] = [
  { id: "MAT-001", ola: 1, proveedor: "Empaque Bajío", concepto: "Cajas Bok Choy 18kg", cantidad: 32000, unidad: "pz", montoUsd: 41600 },
  { id: "MAT-002", ola: 1, proveedor: "Empaque Bajío", concepto: "Cajas Napa 22kg", cantidad: 18000, unidad: "pz", montoUsd: 27000 },
  { id: "MAT-003", ola: 1, proveedor: "Polietilenos GTO", concepto: "Bolsas microperforadas", cantidad: 220000, unidad: "pz", montoUsd: 8800 },
  { id: "MAT-004", ola: 1, proveedor: "Etiquetas MX", concepto: "Etiquetas exportación", cantidad: 240000, unidad: "pz", montoUsd: 6000 },
  { id: "MAT-005", ola: 2, proveedor: "Empaque Bajío", concepto: "Cajas Bok Choy 18kg", cantidad: 46000, unidad: "pz", montoUsd: 59800 },
  { id: "MAT-006", ola: 2, proveedor: "Empaque Bajío", concepto: "Cajas Napa 22kg", cantidad: 26000, unidad: "pz", montoUsd: 39000 },
  { id: "MAT-007", ola: 2, proveedor: "Polietilenos GTO", concepto: "Bolsas microperforadas", cantidad: 320000, unidad: "pz", montoUsd: 12800 },
  { id: "MAT-008", ola: 2, proveedor: "Etiquetas MX", concepto: "Etiquetas exportación", cantidad: 350000, unidad: "pz", montoUsd: 8750 },
  { id: "MAT-009", ola: 3, proveedor: "Empaque Bajío", concepto: "Cajas Bok Choy 18kg", cantidad: 14000, unidad: "pz", montoUsd: 18200 },
  { id: "MAT-010", ola: 3, proveedor: "Empaque Bajío", concepto: "Cajas Napa 22kg", cantidad: 7800, unidad: "pz", montoUsd: 11700 },
  { id: "MAT-011", ola: 3, proveedor: "Polietilenos GTO", concepto: "Bolsas microperforadas", cantidad: 96000, unidad: "pz", montoUsd: 3840 },
  { id: "MAT-012", ola: 3, proveedor: "Etiquetas MX", concepto: "Etiquetas exportación", cantidad: 105000, unidad: "pz", montoUsd: 2625 },
];

// =========================================================================
// PROGRAMA INDIVIDUAL · Agricola JAV (PT02C)
// =========================================================================
export type PosturaJav = {
  sector: string;
  variedad: string;
  hectareas: number;
  fechaSiembra: string;
  fechaCosecha: string;
  posturas: number;
  cajasEstimadas: number;
};

export const PROGRAMA_JAV: PosturaJav[] = [
  { sector: "S1-Norte", variedad: "Shanghai Bok Choy", hectareas: 2.4, fechaSiembra: "2026-09-04", fechaCosecha: "2026-11-15", posturas: 8, cajasEstimadas: 6800 },
  { sector: "S1-Norte", variedad: "Shanghai Bok Choy", hectareas: 2.0, fechaSiembra: "2026-09-18", fechaCosecha: "2026-11-29", posturas: 7, cajasEstimadas: 5900 },
  { sector: "S2-Centro", variedad: "Napa", hectareas: 1.8, fechaSiembra: "2026-09-25", fechaCosecha: "2026-12-08", posturas: 6, cajasEstimadas: 4200 },
  { sector: "S2-Centro", variedad: "Baby Napa", hectareas: 1.6, fechaSiembra: "2026-10-02", fechaCosecha: "2026-12-15", posturas: 6, cajasEstimadas: 4800 },
  { sector: "S3-Sur", variedad: "Shanghai Bok Choy", hectareas: 2.6, fechaSiembra: "2026-10-09", fechaCosecha: "2026-12-22", posturas: 9, cajasEstimadas: 7400 },
  { sector: "S3-Sur", variedad: "Napa", hectareas: 1.9, fechaSiembra: "2026-10-16", fechaCosecha: "2026-12-29", posturas: 6, cajasEstimadas: 4500 },
  { sector: "S4-Este", variedad: "Baby Napa", hectareas: 1.5, fechaSiembra: "2026-10-23", fechaCosecha: "2027-01-08", posturas: 6, cajasEstimadas: 4600 },
  { sector: "S4-Este", variedad: "Shanghai Bok Choy", hectareas: 2.2, fechaSiembra: "2026-11-02", fechaCosecha: "2027-01-18", posturas: 8, cajasEstimadas: 6500 },
  { sector: "S5-Oeste", variedad: "Napa", hectareas: 2.0, fechaSiembra: "2026-11-12", fechaCosecha: "2027-01-30", posturas: 7, cajasEstimadas: 5100 },
  { sector: "S5-Oeste", variedad: "Baby Napa", hectareas: 1.8, fechaSiembra: "2026-11-25", fechaCosecha: "2027-02-12", posturas: 7, cajasEstimadas: 5800 },
  { sector: "S6-Lote-7", variedad: "Shanghai Bok Choy", hectareas: 2.5, fechaSiembra: "2026-12-08", fechaCosecha: "2027-02-25", posturas: 9, cajasEstimadas: 7200 },
  { sector: "S6-Lote-7", variedad: "Napa", hectareas: 1.7, fechaSiembra: "2026-12-22", fechaCosecha: "2027-03-10", posturas: 6, cajasEstimadas: 4500 },
];

// Helpers de formateo
export const fmtUsd = (n: number) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(n);

export const fmtUsdK = (n: number) => `$${Math.round(n / 1000)}K`;

export const fmtMxn = (n: number) =>
  new Intl.NumberFormat("es-MX", { style: "currency", currency: "MXN", maximumFractionDigits: 0 }).format(n);

export const fmtMxnK = (n: number) => `$${Math.round(n)}K MXN`;

export const fmtNum = (n: number) => new Intl.NumberFormat("en-US").format(n);

export const fmtPct = (n: number, signed = false) =>
  `${signed && n > 0 ? "+" : ""}${n.toFixed(n % 1 === 0 ? 0 : 1)}%`;
