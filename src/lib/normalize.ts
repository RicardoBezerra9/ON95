import raw from '@/data/vehicles-raw.json'
import type { Vehicle } from './types'
import { parseAh } from './format'
type R = {Marca:string;Modelo:string;ANO:string;BATERIA?:string;'PREÇO DE VENDA'?:number; TECNOLOGIA?:string; Amperagem?:string}
const map = (r:R):Vehicle => ({
  brand:r.Marca, model:r.Modelo, yearRange:r.ANO, mouraSku:r.BATERIA,
  price: Number(r['PREÇO DE VENDA'] ?? 0), technology:r.TECNOLOGIA, amperage: parseAh(r.Amperagem)
})
export const vehicles:Vehicle[] = (raw as any[]).map(map)
