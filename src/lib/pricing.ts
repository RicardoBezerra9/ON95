import type { Vehicle } from './types'
import { round2, floor10c } from './format'
export type Rec = { brand:'Moura'|'Heliar'|'Zetta'; title:string; sku?:string; price:number; pix:number; parcela10x:number; garantia:string; tecnologia?:string; amperagem?:number; equivalente:boolean; img:string }
export const compute = (v:Vehicle|null): Rec[] => {
  if(!v) return []
  const base = round2(v.price)
  const price = (p:number)=> round2(p)
  const pix   = (p:number)=> floor10c(round2(p*0.97))
  const moura = {brand:'Moura', title:'Moura', sku:v.mouraSku, price:price(base), pix:pix(base), parcela10x:price(base/10), garantia:'24 meses', tecnologia:v.technology, amperagem:v.amperage, equivalente:false, img: pickMoura(v.technology) }
  const heliarBase = price(base*0.97)
  const heliar = {brand:'Heliar', title:'Heliar (Equivalente)', sku:undefined, price:heliarBase, pix:pix(heliarBase), parcela10x:price(heliarBase/10), garantia:'24 meses', tecnologia:v.technology, amperagem:v.amperage, equivalente:true, img: pickHeliar(v.technology) }
  const zettaBase = price(base*0.95)
  const zetta = {brand:'Zetta', title:'Econômica Zetta (Equivalente)', sku:undefined, price:zettaBase, pix:pix(zettaBase), parcela10x:price(zettaBase/10), garantia:'18 meses', tecnologia:'SLI', amperagem:v.amperage, equivalente:true, img:'/images/zetta.png'}
  return [moura, heliar, zetta]
}
const pickMoura = (tech?:string)=> tech?.toUpperCase()==='AGM'? '/images/moura-agm.png': tech?.toUpperCase()==='EFB'? '/images/moura-efb.png' : '/images/moura.png'
const pickHeliar = (tech?:string)=> tech?.toUpperCase()==='AGM'? '/images/heliar-agm.png': tech?.toUpperCase()==='EFB'? '/images/heliar-efb.png' : '/images/heliar.png'
