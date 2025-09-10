'use client'
import { useState } from 'react'
export default function OrderForm(){
  const [form,set]=useState({nome:'',telefone:'',email:'',cpf:'',observacao:''})
  const up=(k:string)=>(e:any)=> set({...form,[k]:e.target.value})
  return (<form className="grid gap-3">
    <div className="grid md:grid-cols-2 gap-3">
      <div><label className="text-sm">Nome</label><input value={form.nome} onChange={up('nome')} className="w-full border rounded-md px-3 py-2"/></div>
      <div><label className="text-sm">Telefone</label><input value={form.telefone} onChange={up('telefone')} className="w-full border rounded-md px-3 py-2"/></div>
      <div><label className="text-sm">E-mail</label><input type="email" value={form.email} onChange={up('email')} className="w-full border rounded-md px-3 py-2"/></div>
      <div><label className="text-sm">CPF/CNPJ</label><input value={form.cpf} onChange={up('cpf')} className="w-full border rounded-md px-3 py-2"/></div>
    </div>
    <div><label className="text-sm">Observações (opcional)</label><textarea value={form.observacao} onChange={up('observacao')} className="w-full border rounded-md px-3 py-2" rows={3}/></div>
    <button type="submit" className="w-full h-12 bg-brandOrange text-[#1B2430] rounded-[12px] font-bold uppercase">Confirmar pedido</button>
  </form>)
}
