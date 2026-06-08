'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { FaWhatsapp, FaShoppingBag, FaDumbbell, FaTools } from 'react-icons/fa';

export default function InstagramLinks() {
  const phoneNumber = "584128762882";
  
  // Mensaje predefinido para asesoría al mayor / personalización
  const whatsappMessage = encodeURIComponent(
    "Hola! Me interesa recibir información sobre precios al mayor para equipar mi gimnasio"
  );
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${whatsappMessage}`;

  return (
    <div className="min-h-screen bg-[#120E08] text-white font-sans antialiased selection:bg-[#3B82F6] selection:text-white flex flex-col justify-between">
      
      <div className="w-full">
        {/* Hero Section (Consistente con la tienda) */}
        <header className="flex flex-col items-center justify-center pt-16 pb-10 px-4 text-center bg-gradient-to-b from-[#35312D]/30 to-transparent">
          <div className="relative w-28 h-28 md:w-32 md:h-32 rounded-full overflow-hidden border-2 border-[#3B82F6] bg-[#35312D] p-1 shadow-xl shadow-black/400">
            <Image
              src="/logo-big.png"
              alt="Zenit Logo"
              fill
              className="object-cover rounded-full"
              priority
            />
          </div>
          <h1 className="mt-4 text-4xl md:text-5xl font-extrabold tracking-wider bg-gradient-to-r from-white via-[#FFFFFF] to-[#3B82F6] bg-clip-text text-transparent drop-shadow">
            ZENIT
          </h1>
          <p className="text-gray-400 text-sm mt-2 tracking-wide max-w-xs mx-auto">
            Barras y Equipamiento deportivo de la mejor calidad
          </p>
        </header>

        {/* Contenedor de Enlaces */}
        <main className="w-full max-w-[400px] mx-auto px-4 flex flex-col gap-5 pb-16">
          
          {/* Botón 1: Catálogo y Tienda */}
          <Link
            href="/"
            className="w-full flex items-center gap-4 p-4 rounded-2xl bg-gradient-to-br from-[#35312D] to-[#120E08] border border-[#35312D] hover:border-[#3B82F6]/50 transition-all duration-300 group hover:shadow-lg hover:shadow-[#3B82F6]/5 active:scale-[0.98]"
          >
            <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-[#3B82F6]/10 text-[#3B82F6] flex items-center justify-center text-xl transition-colors group-hover:bg-[#3B82F6] group-hover:text-white">
              <FaShoppingBag />
            </div>
            <div className="flex-grow text-left">
              <h2 className="font-bold text-base text-white tracking-wide group-hover:text-[#3B82F6] transition-colors">
                Ver Productos y Precios
              </h2>
              <p className="text-xs text-gray-400 mt-0.5">
                Explora nuestro catálogo y haz tu pedido directamente por WhatsApp.
              </p>
            </div>
          </Link>

          {/* Botón 2: Precios al Mayor y Equipamiento de Gyms */}
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full flex items-center gap-4 p-4 rounded-2xl bg-gradient-to-br from-[#35312D] to-[#120E08] border border-[#35312D] hover:border-emerald-500/50 transition-all duration-300 group hover:shadow-lg hover:shadow-emerald-500/5 active:scale-[0.98]"
          >
            <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center text-xl transition-colors group-hover:bg-emerald-500 group-hover:text-white">
              <FaDumbbell />
            </div>
            <div className="flex-grow text-left">
              <h2 className="font-bold text-base text-white tracking-wide group-hover:text-emerald-400 transition-colors">
                Ventas al Mayor
              </h2>
              <p className="text-xs text-gray-400 mt-0.5">
                Te ayudamos con tu box o gimnasio ofreciéndote los mejores precios.
              </p>
            </div>
          </a>

          {/* Botón 3: Barras Personalizadas */}
          {/* <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full flex items-center gap-4 p-4 rounded-2xl bg-gradient-to-br from-[#35312D] to-[#120E08] border border-[#35312D] hover:border-amber-500/50 transition-all duration-300 group hover:shadow-lg hover:shadow-amber-500/5 active:scale-[0.98]"
          >
            <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-amber-500/10 text-amber-400 flex items-center justify-center text-xl transition-colors group-hover:bg-amber-500 group-hover:text-white">
              <FaTools />
            </div>
            <div className="flex-grow text-left">
              <h2 className="font-bold text-base text-white tracking-wide group-hover:text-amber-400 transition-colors">
                Barras a la Medida
              </h2>
              <p className="text-xs text-gray-400 mt-0.5">
                ¿Necesitas un diseño único? Fabricamos estructuras personalizadas según tus necesidades.
              </p>
            </div>
          </a> */}

        </main>
      </div>

      {/* Footer minimalista de marca */}
      <footer className="w-full text-center py-6 text-xs text-gray-600 tracking-widest uppercase">
        © {new Date().getFullYear()} Zenit. Todos los derechos reservados.
      </footer>
    </div>
  );
}