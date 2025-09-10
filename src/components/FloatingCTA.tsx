'use client'
export default function FloatingCTA(){
  return (<div className="fixed left-4 right-4 bottom-20 z-30 pointer-events-none sm:left-auto sm:right-6">
    <div className="pointer-events-auto mx-auto sm:ml-0 sm:mr-0 flex justify-center sm:justify-end">
      <a href="tel:+5511970901461" className="bg-brandBlue text-white px-5 py-3 rounded-[12px] font-bold shadow-md">📞 PEÇA AGORA (11) 97090-1461</a>
    </div>
  </div>)
}
