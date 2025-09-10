'use client'
import { useRef, useState } from 'react'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import CityAutocomplete from '@/components/CityAutocomplete'
import VehicleAutocomplete from '@/components/VehicleAutocomplete'
import RecommendationBlock from '@/components/RecommendationBlock'
import Stepper from '@/components/Stepper'
import FloatingCTA from '@/components/FloatingCTA'
import WhatsAppButton from '@/components/WhatsAppButton'
import OrderForm from '@/components/OrderForm'
import type { City, Vehicle } from '@/lib/types'
import Image from 'next/image'
export default function Home(){
  const wizardRef = useRef<HTMLDivElement|null>(null)
  const onStart = ()=> wizardRef.current?.scrollIntoView({behavior:'smooth'})
  const [city,setCity]= useState<City|null>(null)
  const [vehicle,setVehicle]= useState<Vehicle|null>(null)
  const [step,setStep]= useState<1|2|3>(1)
  const next=()=> setStep(prev=> Math.min(3,(prev+1) as any))
  const prev=()=> setStep(prev=> Math.max(1,(prev-1) as any))
  return (<div>
    <Header onStart={onStart}/>
    <section className="container py-10 md:py-16">
      <div className="grid md:grid-cols-2 gap-8 items-center">
        <div>
          <h1 className="text-[28px] leading-[34px] md:text-[44px] md:leading-[50px] font-extrabold text-brandText">
            A bateria do seu carro entregue e instalada em até 50 minutos
          </h1>
          <div className="mt-6 flex gap-3">
            <button onClick={onStart} className="cta bg-brandOrange text-[#1B2430]">Peça agora</button>
            <button onClick={onStart} className="cta bg-brandBlue text-white">Confira os preços</button>
          </div>
        </div>
        <div className="relative">
          <Image src="/hero/tech.png" alt="Técnico instalando bateria" width={600} height={400} className="w-full h-auto object-contain"/>
          <div className="badge10x absolute -left-4 top-1/2 -translate-y-1/2">em até<br/>10x<br/>sem juros</div>
        </div>
      </div>
    </section>
    <main className="bg-brandBg py-8">
      <section className="container">
        <div className="card p-4" ref={wizardRef}>
          <Stepper step={step}/>

          {step===1 && <div className="mt-4 grid md:grid-cols-3 gap-4">
            <div className="md:col-span-2"><CityAutocomplete value={city} onChange={(c)=>{setCity(c); if(c?.active) setStep(2)}}/></div>
            <div className="md:col-span-1 flex items-end"><button onClick={()=> city && setStep(2)} className="w-full h-12 rounded-[12px] bg-brandBlue text-white font-bold uppercase">Avançar</button></div>
          </div>}
          {step===2 && <div className="mt-4 grid md:grid-cols-3 gap-4">
            <div className="md:col-span-2"><VehicleAutocomplete value={vehicle} onChange={(v)=>{setVehicle(v); if(v) setStep(3)}}/></div>
            <div className="md:col-span-1 flex items-end gap-2">
              <button onClick={prev} className="h-12 px-4 rounded-[12px] border font-bold uppercase">Voltar</button>
              <button onClick={()=> vehicle && setStep(3)} className="flex-1 h-12 rounded-[12px] bg-brandBlue text-white font-bold uppercase">Avançar</button>
            </div>
          </div>}
          {step===3 && <div className="mt-4 grid md:grid-cols-3 gap-4">
            <div className="md:col-span-3"><RecommendationBlock city={city} vehicle={vehicle}/></div>
            <div className="md:col-span-3"><OrderForm/></div>
            <div className="md:col-span-3 flex items-end gap-2">
              <button onClick={prev} className="h-12 px-4 rounded-[12px] border font-bold uppercase">Voltar</button>
            </div>
          </div>}
        </div>
      </section>
    </main>
    <FloatingCTA/><WhatsAppButton/>
    <Footer/>
  </div>)
}
