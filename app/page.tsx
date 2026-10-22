'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { FaWhatsapp, FaChevronLeft, FaChevronRight, FaChevronDown, FaPlay } from 'react-icons/fa';
import { IoCheckmarkCircleOutline, IoHelpCircleOutline } from 'react-icons/io5';
import { PRODUCTS } from '@/constants/PRODUCTS';

// Interfaces
interface Product {
  id: string;
  title: string;
  price: number;
  description: string[];
  images: string[];
}

interface FAQItem {
  question: string;
  answer: string;
}

const PHONE_NUMBER = "584128762882";
const PRELOADED_MESSAGE = encodeURIComponent("Hola, quisiera realizar la compra del siguiente producto:");
const WHATSAPP_LINK = `https://wa.me/${PHONE_NUMBER}?text=${PRELOADED_MESSAGE}`;

// Products Data Object


// Frequently Asked Questions
const FAQS: FAQItem[] = [
  {
    question: "¿Tienen envíos gratis?",
    answer: "Si compras por Mercado Libre, sí. Si no, enviamos con cobro a destino por ZOOM ou MRW."
  },
  {
    question: "¿Qué tan resistentes son las barras?",
    answer: "Están hechas con tubos de hierro al carbono y soldadura MMA. Están diseñadas para aguantar décadas de uso intensivo sin riesgo de que se rompan."
  },
  {
    question: "¿Es difícil instalarlas?",
    answer: "Solo requieres un taladro y unos 20 minutos de tu tiempo. Dándole click a cada producto encontrarás una imagen listando los materiales necesarios y una guía paso a paso de cómo instalarla, además de recomendaciones sobre dónde sí y dónde no las puedes instalar según el producto y tu caso específico."
  },
  {
    question: "¿Qué tasa de cambio usan?",
    answer: "Todos los precios publicados se convierten a Bolívares (Bs.) usando la tasa oficial del dólar del Banco Central de Venezuela (BCV)."
  }
];

// Sub-component for product image gallery slider
function ProductImageSlider({ images, alt }: { images: string[]; alt: string }) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const prevImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const nextImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="relative w-full aspect-square bg-[#120E08]/40 p-4 flex items-center justify-center overflow-hidden group">
      <div className="relative w-full h-full">
        <Image
          src={images[currentIndex] || images[0]}
          alt={`${alt} - Imagen ${currentIndex + 1}`}
          fill
          className="object-contain transition-all duration-300"
        />
      </div>

      {/* Navigation Controls */}
      {images.length > 1 && (
        <>
          <button
            type="button"
            onClick={prevImage}
            className="absolute left-2 top-1/2 -translate-y-1/2 bg-[#120E08]/70 hover:bg-[#3B82F6] text-white p-2 rounded-full transition-colors border border-gray-700/50 z-10"
            aria-label="Imagen anterior"
          >
            <FaChevronLeft className="text-xs" />
          </button>
          <button
            type="button"
            onClick={nextImage}
            className="absolute right-2 top-1/2 -translate-y-1/2 bg-[#120E08]/70 hover:bg-[#3B82F6] text-white p-2 rounded-full transition-colors border border-gray-700/50 z-10"
            aria-label="Imagen siguiente"
          >
            <FaChevronRight className="text-xs" />
          </button>

          {/* Dots Indicator */}
          <div className="absolute bottom-2 left-0 right-0 flex justify-center gap-1.5 z-10">
            {images.map((_, idx) => (
              <span
                key={idx}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  idx === currentIndex ? 'w-4 bg-[#3B82F6]' : 'w-1.5 bg-gray-600'
                }`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

// Sub-component for FAQ item accordion
function FAQAccordionItem({ item }: { item: FAQItem }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border border-[#35312D] rounded-xl overflow-hidden bg-[#120E08]/60 transition-all">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="w-full p-4 flex items-center justify-between text-left gap-4 hover:bg-[#35312D]/30 transition-colors"
      >
        <span className="font-semibold text-white text-sm md:text-base flex items-center gap-2">
          <IoHelpCircleOutline className="text-[#3B82F6] text-xl shrink-0" />
          {item.question}
        </span>
        <FaChevronDown
          className={`text-xs text-gray-400 transition-transform duration-300 shrink-0 ${
            isOpen ? 'rotate-180 text-[#3B82F6]' : ''
          }`}
        />
      </button>
      {isOpen && (
        <div className="px-4 pb-4 pt-1 text-xs md:text-sm text-gray-300 border-t border-[#35312D]/50 bg-[#120E08]/80 leading-relaxed">
          {item.answer}
        </div>
      )}
    </div>
  );
}

export default function ZenitPage() {
  return (
    <div className="min-h-screen bg-[#120E08] text-white font-sans antialiased selection:bg-[#3B82F6] selection:text-white relative pb-24">
      
      {/* Centered Title Header */}
      <header className="flex flex-col items-center justify-center pt-12 pb-6 px-4 text-center bg-gradient-to-b from-[#35312D]/30 to-transparent">
        <div className="relative w-24 h-24 rounded-full overflow-hidden border-2 border-[#3B82F6] bg-[#35312D] p-1 shadow-xl shadow-black/40 mb-3">
          <Image
            src="/logo-big.png"
            alt="Zenit Logo"
            fill
            className="object-cover rounded-full"
            priority
          />
        </div>
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-wider bg-gradient-to-r from-white via-white to-[#3B82F6] bg-clip-text text-transparent drop-shadow">
          Zenit
        </h1>
      </header>

      <main className="max-w-5xl mx-auto px-4">
        
        {/* Video Tutorial & Buying Guide Section */}
        <section className="my-6 text-center max-w-3xl mx-auto">
          <div className="relative p-1 rounded-2xl bg-gradient-to-r from-[#35312D] via-[#3B82F6]/50 to-[#35312D] shadow-2xl">
            <div className="bg-[#120E08] p-4 md:p-6 rounded-[14px]">
              
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#3B82F6]/10 border border-[#3B82F6]/30 text-[#3B82F6] text-xs font-semibold uppercase tracking-wider mb-3">
                <FaPlay className="text-[10px] animate-pulse" /> Guía Rápida de Compra
              </div>

              <h2 className="text-lg md:text-2xl font-bold text-white mb-2">
                Mira lo fácil que es comprar y hacer tu pedido
              </h2>
              <p className="text-xs md:text-sm text-gray-400 mb-4">
                En este video de 1 minuto te explicamos todo el proceso paso a paso
              </p>

              <div className="relative w-full aspect-video rounded-xl overflow-hidden border border-[#35312D] bg-black shadow-lg group">
                <iframe
                  className="w-full h-full"
                  src="https://www.youtube.com/embed/dQw4w9WgXcQ"
                  title="Video Guía de Compra - Zenit"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>

            </div>
          </div>
        </section>

        {/* Instructions Section
        <section className="bg-gradient-to-br from-[#35312D]/50 via-[#35312D]/20 to-[#120E08] p-6 rounded-2xl border border-[#35312D] my-6 shadow-xl text-center">
          <h2 className="text-[#3B82F6] font-bold text-lg md:text-xl uppercase tracking-wider mb-4">
            ¿Cómo comprar?
          </h2>

          <ol className="text-sm md:text-base text-gray-200 space-y-3 max-w-2xl mx-auto text-left list-none">
            <li className="flex items-start gap-3 bg-[#120E08]/60 p-3 rounded-xl border border-gray-800">
              <span className="flex-shrink-0 bg-[#3B82F6] text-white font-bold w-6 h-6 rounded-full flex items-center justify-center text-xs mt-0.5">
                1
              </span>
              <span>Tómale cap al producto que quieras comprar.</span>
            </li>
            <li className="flex items-start gap-3 bg-[#120E08]/60 p-3 rounded-xl border border-gray-800">
              <span className="flex-shrink-0 bg-[#3B82F6] text-white font-bold w-6 h-6 rounded-full flex items-center justify-center text-xs mt-0.5">
                2
              </span>
              <span>
                Dale click al botón de <span className="text-[#25D366] font-semibold">WhatsApp</span> y envíanos el cap del producto.
              </span>
            </li>
          </ol>

          <p className="mt-5 text-xs md:text-sm text-gray-300 font-medium tracking-wide">
            Te atenderemos lo más pronto posible.
          </p>

          <div className="mt-4 pt-4 border-t border-[#35312D]/60 inline-block w-full max-w-lg">
            <p className="text-xs md:text-sm text-[#3B82F6] font-semibold tracking-wide">
              🚚 Si estás en la ciudad de Mérida o zonas cercanas, te descontamos el envío.
            </p>
          </div>
        </section> */}

        {/* Products Section */}
        <section className="mt-12">
          <div className="flex items-center justify-between mb-6 pb-2 border-b border-[#35312D]">
            <h2 className="text-2xl md:text-3xl font-extrabold tracking-wide text-white">
              Productos
            </h2>
            <span className="text-xs text-gray-400 uppercase tracking-widest font-medium">
              {PRODUCTS.length} disponibles
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {PRODUCTS.map((product) => (
              <div
                key={product.id}
                className="flex flex-col justify-between rounded-2xl overflow-hidden border border-[#35312D] bg-gradient-to-br from-[#35312D] to-[#120E08] transition-all duration-300 hover:border-gray-600 hover:shadow-lg hover:shadow-[#3B82F6]/5"
              >
                <div className="w-full aspect-square">
                  <ProductImageSlider images={product.images} alt={product.title} />
                </div>

                <div className="p-5 border-t border-[#35312D]/50 bg-gradient-to-t from-[#120E08]/80 to-transparent flex flex-col flex-grow justify-between">
                  <div>
                    <h3 className="text-lg font-medium text-white line-clamp-2 min-h-[3.5rem]">
                      {product.title}
                    </h3>

                    <div className="mt-2 flex items-baseline justify-between">
                      <span className="text-xs text-gray-400 tracking-wider uppercase">
                        Precio
                      </span>
                      <span className="text-2xl font-extrabold text-[#3B82F6]">
                        ${product.price}
                      </span>
                    </div>
                  </div>

                  {/* "Ver detalles" Link to Dynamic Page */}
                  <Link
                    href={`/product/${product.id}`}
                    className="mt-4 w-full bg-[#3B82F6]/10 hover:bg-[#3B82F6] text-[#3B82F6] hover:text-white font-semibold py-2.5 px-4 rounded-xl border border-[#3B82F6]/40 hover:border-[#3B82F6] transition-all duration-200 text-sm flex items-center justify-center gap-1.5"
                  >
                    Ver detalles
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Frequently Asked Questions Section */}
        <section className="mt-16 bg-gradient-to-br from-[#35312D]/40 via-[#120E08] to-[#120E08] p-6 md:p-8 rounded-2xl border border-[#35312D]">
          <div className="mb-6 text-center md:text-left">
            <h2 className="text-2xl md:text-3xl font-extrabold tracking-wide text-white">
              Preguntas Frecuentes
            </h2>
            <p className="text-xs md:text-sm text-gray-400 mt-1">
              Resolvemos tus dudas principales sobre envíos, resistencia e instalación
            </p>
          </div>

          <div className="space-y-3 max-w-3xl mx-auto">
            {FAQS.map((faq, index) => (
              <FAQAccordionItem key={index} item={faq} />
            ))}
          </div>
        </section>

      </main>

      {/* Floating WhatsApp Action Button */}
      <a
        href={WHATSAPP_LINK}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contactar por WhatsApp"
        className="fixed bottom-6 right-6 z-40 bg-[#25D366] hover:bg-[#20ba5a] text-white p-4 rounded-full shadow-2xl shadow-black/80 transition-all duration-300 hover:scale-110 active:scale-95 flex items-center justify-center border-2 border-white/20 group"
      >
        <FaWhatsapp className="text-3xl" />
        <span className="max-w-0 overflow-hidden whitespace-nowrap group-hover:max-w-xs transition-all duration-500 ease-in-out font-bold text-sm pl-0 group-hover:pl-2">
          Comprar por WhatsApp
        </span>
      </a>
    </div>
  );
}