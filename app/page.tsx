import React from 'react';
import Image from 'next/image';

const products = [
  { 
    id: 1, 
    name: "Esmalte Violeta Vibrante", 
    price: "$12.000", 
    img: "/esmalte de uñas.jpg",
    category: "Uñas"
  },
  { 
    id: 2, 
    name: "Labial Matte Intenso", 
    price: "$28.000", 
    img: "/labial.jpg",
    category: "Labios"
  },
  { 
    id: 3, 
    name: "Rubor Satinado Pro", 
    price: "$35.000", 
    img: "/Rubor Compacto.jpg",
    category: "Rostro"
  },
];

export default function LaPastusitaPremium() {
  const whatsappUrl = "https://wa.me/573113462128?text=Hola!%20Visité%20tu%20página%20de%20La%20Pastusita%20y%20quisiera%20más%20información.";
  const smartDicomUrl = "https://smartdicom.com/";

  return (
    <div className="min-h-screen bg-[#FDF2F8] font-sans text-gray-950">
      
      {/* BOTÓN FLOTANTE DE WHATSAPP */}
      <a 
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-8 right-8 z-[100] bg-[#25D366] text-white p-4 rounded-full shadow-[0_10px_30px_rgba(37,211,102,0.4)] hover:scale-110 transition-transform active:scale-95 flex items-center justify-center group"
      >
        <span className="absolute right-full mr-3 bg-white text-gray-800 text-xs font-black px-3 py-1.5 rounded-lg shadow-xl opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap border border-gray-100">
          ¿Necesitas ayuda? Chatea con nosotros
        </span>
        <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
        </svg>
      </a>

      {/* NAVBAR */}
      <nav className="fixed top-0 w-full z-50 bg-white/50 backdrop-blur-xl border-b border-white/20 px-6 py-3 flex justify-between items-center shadow-sm">
        <span className="text-3xl font-extrabold text-[#db2777] tracking-tight italic font-serif">La Pastusita</span>
        <div className="hidden md:flex space-x-10 text-xs font-black uppercase tracking-[0.2em] text-gray-800">
          <a href={smartDicomUrl} className="hover:text-[#db2777] transition">Inicio</a>
          <a href={smartDicomUrl} className="hover:text-[#db2777] transition">Tienda</a>
          <a href={smartDicomUrl} className="hover:text-[#db2777] transition">Servicios</a>
        </div>
        <a href={smartDicomUrl} className="bg-gray-950 text-white px-7 py-2.5 rounded-full text-xs font-black uppercase tracking-widest hover:bg-[#db2777] transition-all">
        CARRITO
        </a>
      </nav>

      {/* HERO SECTION */}
      <header className="relative min-h-screen flex items-center justify-center overflow-hidden pt-28 bg-white rounded-b-[4rem] shadow-2xl border-b border-pink-100">
        <div className="absolute inset-0 z-0 bg-gradient-to-br from-white via-white to-pink-100 opacity-60"></div>
        
        <div className="relative z-10 max-w-7xl mx-auto w-full px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center text-center lg:text-left">
          <div>
            <span className="inline-block bg-pink-100 text-[#db2777] px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-[0.2em] mb-6">Nueva Colección 2026</span>
            <h1 className="text-7xl md:text-9xl font-black text-gray-950 leading-none tracking-tighter mb-6">
              Ilumina tu <span className="font-serif italic text-[#db2777]">Belleza</span>.
            </h1>
            <p className="text-2xl md:text-3xl text-gray-800 font-medium italic mb-12 max-w-xl mx-auto lg:mx-0">Maquillaje de alta gama para quienes se atreven a brillar.</p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center lg:justify-start">
              <a href={whatsappUrl} target="_blank" className="bg-[#db2777] text-white px-10 py-5 rounded-2xl text-xl font-extrabold hover:scale-105 transition-all shadow-xl text-center">
                PEDIR POR WHATSAPP
              </a>
              <a href={smartDicomUrl} className="bg-white border-2 border-pink-200 text-gray-800 px-10 py-5 rounded-2xl text-xl font-extrabold hover:bg-pink-50 transition-all text-center">
                VER CATÁLOGO
              </a>
            </div>
          </div>

          <div className="relative aspect-square flex items-center justify-center lg:justify-end">
            <div className="relative w-full h-full max-w-[550px] bg-white rounded-full p-6 shadow-2xl border border-pink-50 overflow-hidden">
              <Image src="/logo.jpg" alt="Logo" fill className="object-contain scale-90" priority />
            </div>
          </div>
        </div>
      </header>

      {/* PRODUCTOS */}
      <section className="max-w-7xl mx-auto py-28 px-6">
        <h2 className="text-5xl font-serif font-black text-center mb-20 text-gray-950">Nuestros <span className="text-[#db2777]">Íconos</span></h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-14">
          {products.map((product) => (
            <div key={product.id} className="group bg-white p-6 rounded-[2.5rem] shadow-xl border border-pink-50 hover:-translate-y-3 transition-all duration-500">
              <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[2rem] bg-pink-50">
                <Image src={product.img} alt={product.name} fill className="object-cover group-hover:scale-105 transition-transform duration-700" />
              </div>
              <div className="mt-8 flex justify-between items-center px-2">
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 leading-tight">{product.name}</h3>
                  <p className="text-[#db2777] font-black text-2xl mt-1">{product.price}</p>
                </div>
                <a href={whatsappUrl} className="bg-gray-950 text-white p-4 rounded-full hover:bg-[#db2777] transition-colors shadow-lg">
                   <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"></path></svg>
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-gray-950 pt-28 pb-16 px-6 text-white rounded-t-[4rem]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-16 text-center md:text-left items-center">
          <div>
            <h3 className="text-4xl font-black text-[#db2777] italic mb-5">La Pastusita</h3>
            <p className="text-gray-400">Desarrollado con la tecnología de <a href={smartDicomUrl} className="underline hover:text-white transition">SmartDICOM</a>.</p>
          </div>
          <div className="flex flex-col space-y-4 font-bold uppercase tracking-widest text-sm items-center">
            <a href={smartDicomUrl} className="hover:text-pink-400 transition underline underline-offset-8">Visitar Web Oficial</a>
            <a href={whatsappUrl} className="hover:text-pink-400 transition">Soporte Técnico</a>
          </div>
          <div className="flex justify-center md:justify-end space-x-6">
            <span className="text-gray-500 font-black text-xl">IG</span>
            <span className="text-gray-500 font-black text-xl">FB</span>
            <span className="text-gray-500 font-black text-xl">TK</span>
          </div>
        </div>
        <div className="text-center text-gray-600 text-[10px] mt-20 tracking-[0.5em] uppercase">© 2026 Powered by SmartDICOM</div>
      </footer>
    </div>
  );
}