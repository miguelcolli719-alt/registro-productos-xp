// src/data/productos.ts
// Datos mock — en producción se reemplaza con llamada a API o CMS

import type { Producto } from "../types/producto";

export const productos: Producto[] = [
  {
    id: "nar-001",
    nombre: "Naranja Valencia",
    categoria: "naranja",
    descripcion:
      "Naranja dulce cultivada sin agroquimicos en las huertas de Tekax. Jugosa y perfecta para agua fresca o consumo directo.",
    precio: 25,
    unidad: "kg",
    imagen: "",
    productor: "Don Aurelio Dzul",
    stock: 200,
    entrega: "inmediata",
    tags: ["orgánico", "sin agroquímicos", "local"],
    destacado: true,
  },
  {
    id: "lim-001",
    nombre: "Limón Persa",
    categoria: "limon",
    descripcion:
      "Limón sin semilla, aroma intenso y alto contenido de jugo. Ideal para cocina yucateca y marinados.",
    precio: 30,
    unidad: "kg",
    imagen: "",
    productor: "Familia Canul",
    stock: 150,
    entrega: "inmediata",
    tags: ["sin semilla", "artesanal", "local"],
    destacado: true,
  },
  {
    id: "tor-001",
    nombre: "Toronja Roja",
    categoria: "toronja",
    descripcion:
      "Toronja de pulpa rojiza con dulzor natural. Cosechada de árboles de más de 10 años en suelo yucateco.",
    precio: 20,
    unidad: "pieza",
    imagen: "",
    productor: "Rancho Los Pech",
    stock: 80,
    entrega: "1-3 dias",
    tags: ["orgánico", "tradicional maya"],
    destacado: false,
  },
  {
    id: "man-001",
    nombre: "Mandarina Satsuma",
    categoria: "mandarina",
    descripcion:
      "Mandarina fácil de pelar, muy dulce y sin semillas. Excelente para colación o regalar en canastas.",
    precio: 35,
    unidad: "kg",
    imagen: "",
    productor: "Doña Esperanza Tun",
    stock: 60,
    entrega: "1-3 dias",
    tags: ["sin semilla", "dulce", "local"],
    destacado: true,
  },
  {
    id: "lim-002",
    nombre: "Limón Italiano",
    categoria: "limon",
    descripcion:
      "Limón de cáscara gruesa ideal para ralladura y postres. Fragancia floral única cultivada en Tekax.",
    precio: 40,
    unidad: "kg",
    imagen: "",
    productor: "Huerta San Isidro",
    stock: undefined,
    entrega: "por encargo",
    tags: ["artesanal", "para repostería"],
    destacado: false,
  },
  {
    id: "nar-002",
    nombre: "Caja mixta de cítricos",
    categoria: "otro",
    descripcion:
      "Caja de temporada con naranja, limón y mandarina directamente del productor. Perfecta para familia o negocio.",
    precio: 180,
    unidad: "caja",
    imagen: "",
    productor: "Cooperativa Tekax",
    stock: 30,
    entrega: "1-3 dias",
    tags: ["variado", "económico", "cooperativa"],
    destacado: true,
  },
];

export const categorias = [
  { value: "naranja", label: "Naranja" },
  { value: "limon", label: "Limón" },
  { value: "toronja", label: "Toronja" },
  { value: "mandarina", label: "Mandarina" },
  { value: "otro", label: "Mixtos" },
] as const;
