export type Categoria = "naranja" | "limon" | "toronja" | "mandarina" | "otro";

export type UnidadVenta = "kg" | "pieza" | "caja" | "docena" | "costal";

export type TiempoEntrega =
  | "inmediata"
  | "1-3 dias"
  | "1 semana"
  | "por encargo";

export interface Producto {
  id: string;
  nombre: string;
  categoria: Categoria;
  descripcion: string;
  precio: number;
  unidad: UnidadVenta;
  imagen: string;
  productor: string;
  stock?: number;
  entrega: TiempoEntrega;
  tags: string[];
  destacado?: boolean;
}
