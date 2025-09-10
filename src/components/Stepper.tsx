export default function Stepper({step}:{step:1|2|3}){
  const Item=({n,label}:{n:number;label:string})=> (<div className={`flex-1 text-center py-2 ${step===n? 'font-bold text-brandBlue':'text-gray-500'}`}><div className={`inline-flex items-center justify-center w-6 h-6 mr-2 rounded-full border ${step===n?'border-brandBlue text-brandBlue':'border-gray-300'}`}>{n}</div>{label}</div>)
  return (<div className="flex items-center justify-between text-sm"> <Item n={1} label="Selecione a cidade"/> <Item n={2} label="Escolha o veículo"/> <Item n={3} label="Confirme seus dados"/> </div>)
}
