'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { IoCheckmarkCircle, IoEllipseOutline, IoClose } from 'react-icons/io5';
import { FaWhatsapp, FaRulerCombined, FaPlus, FaMinus } from 'react-icons/fa';

// Definición de la interfaz del producto modificada
interface Product {
  title: string;
  price: number;
  image: string;
  'measurements-image': string; // Nueva propiedad para la imagen de medidas
}

const phoneNumber = "584128762882"; 

// Array de productos actualizado
const PRODUCTS: Product[] = [
  {
    "title": "Barra de dominadas para puerta",
    "price": 50,
    "image": "images/img-1.png",
    "measurements-image": "images/measures-1.png"
  },
  {
    "title": "Barra de dominadas para pared",
    "price": 85,
    "image": "images/img-2.png",
    "measurements-image": "images/measures-2.png"
  },
  {
    "title": "estación de dominadas",
    "price": 220,
    "image": "images/img-3.png",
    "measurements-image": "images/measures-3.png"
  },
  {
    "title": "Barras paralelas",
    "price": 130,
    "image": "images/img-4.png",
    "measurements-image": "images/measures-4.png"
  },
  {
    "title": "Barras paralelas para pared",
    "price": 80,
    "image": "images/img-5.png",
    "measurements-image": "images/measures-5.png"
  },
  {
    "title": "Barra 2 en 1 dominadas y paralelas",
    "price": 105,
    "image": "images/img-6.png",
    "measurements-image": "images/measures-6.png"
  }
];

export default function MiniStore() {
  const [selectedProducts, setSelectedProducts] = useState<Product[]>([]);
  // Estado para controlar qué imagen de medidas se está mostrando en el modal
  const [activeMeasurementsImage, setActiveMeasurementsImage] = useState<string | null>(null);

  const toggleProduct = (product: Product) => {
    const isSelected = selectedProducts.some((p) => p.title === product.title);
    if (isSelected) {
      setSelectedProducts(selectedProducts.filter((p) => p.title !== product.title));
    } else {
      setSelectedProducts([...selectedProducts, product]);
    }
  };

  const handleCheckout = () => {
    if (selectedProducts.length === 0) return;

    const phoneNumber = "584128762882";
    const productListText = selectedProducts.map(p => p.title).join(", ");
    const baseMessage = `Hola! quisiera comprar estos productos: ${productListText}.`;
    
    const encodedMessage = encodeURIComponent(baseMessage);
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
    
    window.open(whatsappUrl, '_blank');
  };

  return (
    <div className="min-h-screen bg-[#120E08] text-white font-sans antialiased selection:bg-[#3B82F6] selection:text-white">
      
      {/* Hero Section */}
      <header className="flex flex-col items-center justify-center pt-12 pb-8 px-4 text-center bg-gradient-to-b from-[#35312D]/30 to-transparent">
        <div className="relative w-28 h-28 md:w-32 md:h-32 rounded-full overflow-hidden border-2 border-[#3B82F6] bg-[#35312D] p-1 shadow-xl shadow-black/40">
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
      </header>



      {/* Hero Section */}
{/* <header className="relative w-full min-h-[45vh] md:min-h-[50vh] flex flex-col items-center justify-center text-center px-4 overflow-hidden">
  <div className="absolute inset-0 z-0">
    <Image
      src="/hero.jpg"
      alt="Zenit Calisthenics Background"
      fill
      priority
      className="object-cover object-center transform scale-105"
    />
    <div className="absolute inset-0 bg-gradient-to-b from-[#120E08]/40 via-[#120E08]/75 to-[#120E08]"></div>
  </div>

  <div className="relative z-10 flex flex-col items-center max-w-2xl mx-auto mt-6">
    
    <div className="relative w-24 h-24 md:w-24 md:h-24 mb-4 drop-shadow-[0_4px_12px_rgba(0,0,0,0.5)]">
      <Image
        src="/logo-big.png"
        alt="Zenit Logo"
        fill
        className="object-contain"
        priority
      />
    </div>

    <h1 className="text-5xl md:text-6xl font-black tracking-widest bg-gradient-to-r from-white via-[#FFFFFF] to-[#3B82F6] bg-clip-text text-transparent drop-shadow-[0_4px_8px_rgba(0,0,0,0.8)]">
      ZENIT
    </h1>

  </div>
</header> */}



      {/* Instrucciones */}
      <main className="max-w-6xl mx-auto px-4 pb-32">
        <div className="bg-gradient-to-r from-[#35312D]/50 to-[#120E08] p-4 rounded-xl border border-[#35312D] text-center my-6 shadow-md">
          <p className="text-sm md:text-base text-gray-300">
            Selecciona los productos que quieras comprar y dale click al botón <span className="text-[#3B82F6] font-semibold">"Finalizar compra por WhatsApp"</span>.
          </p>
        </div>

        <div className="bg-[#3B82F6]/5 border border-[#3B82F6]/20 p-3.5 rounded-xl text-center mb-8 max-w-3xl mx-auto shadow-sm">
          <p className="text-sm text-gray-300 tracking-wide font-medium">
            📢 Todos los precios corresponden a la tasa <span className="text-[#3B82F6] font-bold">BCV</span> del día.
          </p>
        </div>

        {/* Sección Cómo Comprar con Video Propio Local */}
        {/* <section className="mt-8 mb-12 bg-gradient-to-br from-[#35312D]/40 to-[#120E08] p-6 rounded-2xl border border-[#35312D] max-w-3xl mx-auto">
          <h2 className="text-xl md:text-2xl font-bold text-[#3B82F6] mb-4 text-center tracking-wide uppercase">
            ¿Cómo comprar?
          </h2>
          <p className="text-sm text-gray-300 text-center mb-6">
            Mira este breve video tutorial donde te explicamos paso a paso cómo seleccionar tus barras y finalizar el pedido.
          </p>
          <div className="relative w-full aspect-video rounded-xl overflow-hidden shadow-2xl border border-gray-700/30 bg-black/40">
            <video
              src="/videos/tutorial.mp4"
              controls
              preload="metadata"
              className="w-full h-full object-cover"
            >
              Tu navegador no soporta la reproducción de videos.
            </video>
          </div>
        </section> */}

        {/* Grid de Productos */}
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
          {PRODUCTS.map((product) => {
            const isSelected = selectedProducts.some((p) => p.title === product.title);
            return (
              <div 
                key={product.title}
                className={`relative flex flex-col justify-between rounded-2xl overflow-hidden border bg-gradient-to-br from-[#35312D] to-[#120E08] select-none group transition-all duration-300 hover:shadow-lg hover:shadow-[#3B82F6]/5 ${
                  isSelected ? 'border-[#3B82F6] scale-[1.01] shadow-md shadow-black/50' : 'border-[#35312D] hover:border-gray-600'
                }`}
              >
                {/* Checkbox Circular Top-Right informativo/interactivo */}
                <button 
                  type="button"
                  onClick={() => toggleProduct(product)}
                  className="absolute top-3 right-3 z-10 text-2xl transition-transform duration-200 active:scale-95"
                >
                  {isSelected ? (
                    <IoCheckmarkCircle className="text-[#3B82F6] bg-[#120E08] rounded-full" />
                  ) : (
                    <IoEllipseOutline className="text-gray-400 group-hover:text-white" />
                  )}
                </button>

                {/* Contenedor de la Imagen (Click también selecciona) */}
                <div 
                  onClick={() => toggleProduct(product)}
                  className="relative w-full aspect-square bg-[#120E08]/40 p-4 flex items-center justify-center cursor-pointer"
                >
                  <div className="relative w-full h-full transition-transform duration-300 group-hover:scale-105">
                    <Image
                      src={`/${product.image}`}
                      alt={product.title}
                      fill
                      className="object-contain"
                    />
                  </div>
                </div>

                {/* Detalles y Botones del Producto */}
                <div className="p-5 border-t border-[#35312D]/50 bg-gradient-to-t from-[#120E08]/80 to-transparent flex flex-col flex-grow justify-between">
                  <div className="cursor-pointer" onClick={() => toggleProduct(product)}>
                    <h3 className="text-lg font-medium text-white line-clamp-2 min-h-[3.5rem]">
                      {product.title}
                    </h3>
                    <div className="mt-1 flex items-center justify-between">
                      <span className="text-xs text-gray-400 tracking-wider uppercase">Precio</span>
                      <span className="text-xl font-bold text-[#3B82F6]">${product.price}</span>
                    </div>
                  </div>

                  {/* Fila de Botones de Acción */}
                  <div className="mt-4 grid grid-cols-2 gap-3">
                    {/* Botón Ver Medidas */}
                    <button
                      type="button"
                      onClick={() => setActiveMeasurementsImage(`/${product['measurements-image']}`)}
                      className="flex items-center justify-center gap-2 bg-[#35312D] hover:bg-[#47423d] text-gray-200 hover:text-white text-sm font-medium py-2.5 px-3 rounded-xl transition-colors border border-gray-600/30"
                    >
                      <FaRulerCombined className="text-xs text-[#3B82F6]" />
                      <span>Medidas</span>
                    </button>

                    {/* Botón Comprar / Añadir */}
                    <button
                      type="button"
                      onClick={() => toggleProduct(product)}
                      className={`flex items-center justify-center gap-2 text-sm font-bold py-2.5 px-3 rounded-xl transition-all duration-200 active:scale-95 ${
                        isSelected 
                          ? 'bg-red-950/40 hover:bg-red-900/40 text-red-400 border border-red-900/50' 
                          : 'bg-gradient-to-r from-[#3B82F6] to-[#1D4ED8] text-white shadow-md shadow-[#3B82F6]/10'
                      }`}
                    >
                      {isSelected ? (
                        <>
                          <FaMinus className="text-xs" />
                          <span>Quitar</span>
                        </>
                      ) : (
                        <>
                          <FaPlus className="text-xs" />
                          <span>Añadir</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
          <div className="min-h-10"></div>

          <div className="mt-6 pt-6 border-t border-[#35312D]/40 text-center flex flex-col items-center">
            <span className="text-xs text-gray-500 font-medium uppercase tracking-wider mb-3">
              ¿Tienes alguna duda?
            </span>
            <a
              href={`https://wa.me/${phoneNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-semibold text-xs py-2 px-4 rounded-full transition-all duration-300 shadow-md shadow-emerald-950/20 active:scale-95 tracking-wide"
            >
              <FaWhatsapp className="text-sm" />
              <span>Contáctanos por WhatsApp</span>
            </a>
          </div>

          <div className="min-h-44"></div>

        </section>

      </main>

      {/* MODAL DE MEDIDAS (Centrado horizontal y verticalmente) */}
      {activeMeasurementsImage && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-2 bg-black/80 backdrop-blur-sm animate-fade-in"
          onClick={() => setActiveMeasurementsImage(null)} // Cierra al hacer click fuera
        >
          <div 
            className="relative w-full max-w-[400px] bg-[#35312D] rounded-2xl p-2 border border-[#3B82F6]/40 shadow-2xl flex flex-col items-center justify-center"
            onClick={(e) => e.stopPropagation()} // Evita que se cierre al hacer click dentro del modal
          >
            {/* Botón de cerrar "X" */}
            <button
              type="button"
              onClick={() => setActiveMeasurementsImage(null)}
              className="absolute top-3 right-3 text-2xl text-gray-400 hover:text-white transition-colors bg-[#120E08]/60 p-1 rounded-full"
              aria-label="Cerrar modal"
            >
              <IoClose />
            </button>

            {/* Título interno del modal */}
            <h4 className="text-[#3B82F6] font-bold tracking-wide text-sm uppercase mb-4 self-start flex items-center gap-2">
              <FaRulerCombined /> Especificaciones Técnicas
            </h4>

            {/* Contenedor de la Imagen de Medidas */}
            <div className="relative w-full aspect-square bg-[#120E08]/50 rounded-xl p-0 flex items-center justify-center">
              <Image
                src={activeMeasurementsImage}
                alt="Medidas del producto"
                fill
                className="object-contain p-0"
              />
            </div>
          </div>
        </div>
      )}

      {/* Footer Fijo / Resumen de Compra Flotante */}
      {selectedProducts.length > 0 && (
        <footer className="fixed bottom-0 left-0 right-0 z-40 bg-gradient-to-t from-[#120E08] via-[#120E08]/95 to-[#35312D]/90 border-t border-[#35312D] shadow-2xl backdrop-blur-md">
          <div className="max-w-4xl mx-auto p-4 flex flex-col gap-4">
            
            {/* Lista de miniaturas */}
            <div className="flex flex-col gap-2">
              <p className="text-xs md:text-sm text-gray-400 font-medium">
                Quieres comprar: <span className="text-white font-semibold">{selectedProducts.map(p => p.title).join(', ')}</span>
              </p>
              
              <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-thin scrollbar-thumb-[#35312D]">
                {selectedProducts.map((product) => (
                  <div 
                    key={`thumb-${product.title}`}
                    className="relative w-12 h-12 rounded-lg bg-[#35312D] border border-[#3B82F6]/40 p-1 shrink-0 flex-none"
                  >
                    <Image
                      src={`/${product.image}`}
                      alt={`Miniatura ${product.title}`}
                      fill
                      className="object-contain p-0.5"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Botón de Checkout */}
            <button
              onClick={handleCheckout}
              className="w-full bg-gradient-to-r from-[#3B82F6] to-[#1D4ED8] hover:from-[#1D4ED8] hover:to-[#3B82F6] text-white font-bold py-3.5 px-6 rounded-xl flex items-center justify-center gap-3 transition-all duration-300 shadow-lg shadow-[#3B82F6]/20 active:scale-[0.99]"
            >
              <FaWhatsapp className="text-2xl" />
              <span className="tracking-wide">Finalizar compra por WhatsApp</span>
            </button>
            
          </div>
        </footer>
      )}
    </div>
  );
}