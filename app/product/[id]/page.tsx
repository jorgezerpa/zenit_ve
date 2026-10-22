'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { FaWhatsapp, FaChevronLeft, FaChevronRight, FaArrowLeft } from 'react-icons/fa';
import { IoCheckmarkCircleOutline } from 'react-icons/io5';
import { PRODUCTS } from '@/constants/PRODUCTS';


const PHONE_NUMBER = "584128762882";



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
    <div className="relative w-full h-full bg-[#120E08] flex items-center justify-center overflow-hidden group">
      <div className="relative w-full h-full">
        <Image
          src={images[currentIndex] || images[0]}
          alt={`${alt} - Imagen ${currentIndex + 1}`}
          fill
          className="object-contain transition-all duration-300"
        />
      </div>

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

export default function ProductDetailPage() {
  const params = useParams();
  const productId = params?.id as string;

  const product = PRODUCTS.find((p) => p.id === productId) || PRODUCTS[0];

  const productWhatsAppMessage = encodeURIComponent(
    `Hola, quisiera realizar la compra del producto: ${product.title} ($${product.price})`
  );
  const productWhatsAppLink = `https://wa.me/${PHONE_NUMBER}?text=${productWhatsAppMessage}`;

  return (
    <div className="min-h-screen bg-[#120E08] text-white font-sans antialiased selection:bg-[#3B82F6] selection:text-white pb-24">
      
      {/* Top Navigation Bar with Back Button */}
      <div className="max-w-4xl mx-auto px-4 pt-6 pb-2">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-gray-300 hover:text-[#3B82F6] transition-colors bg-[#35312D]/40 border border-[#35312D] py-2 px-4 rounded-xl"
        >
          <FaArrowLeft className="text-xs" />
          <span>Volver a productos</span>
        </Link>
      </div>

      <main className="max-w-4xl mx-auto flex flex-col items-center text-center">
        
        {/* Title & Price Section */}
        <div className="w-full px-4 py-4">
          <h1 className="text-2xl md:text-4xl font-extrabold tracking-wide text-white">
            {product.title}
          </h1>
          <p className="text-3xl font-extrabold text-[#3B82F6] mt-2">
            ${product.price}
          </p>
        </div>

        {/* Images Container: Full width without padding on mobile (fixed 45vh height), max 500px and centered on wider screens */}
        <div className="w-full md:max-w-[500px] md:mx-auto md:rounded-2xl md:overflow-hidden md:border md:border-[#35312D] h-[45vh] md:aspect-square my-2">
          <ProductImageSlider images={product.images} alt={product.title} />
        </div>

        {/* Description Section & Details */}
        <div className="w-full max-w-2xl px-4 mt-6 flex flex-col gap-6">
          <div className="text-left bg-gradient-to-br from-[#35312D]/50 to-[#120E08] border border-[#35312D] rounded-2xl p-5 md:p-6 shadow-xl">
            <h2 className="text-sm uppercase tracking-wider font-bold text-[#3B82F6] mb-4 flex items-center gap-2">
              <IoCheckmarkCircleOutline className="text-lg" />
              Características del producto
            </h2>

            <ul className="space-y-3">
              {product.description.map((item, idx) => (
                <li key={idx} className="flex items-start gap-3 text-sm text-gray-200">
                  <IoCheckmarkCircleOutline className="text-emerald-400 text-base shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Action Button */}
          <a
            href={productWhatsAppLink}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full bg-[#25D366] hover:bg-[#20ba5a] text-white font-bold py-4 px-6 rounded-2xl shadow-xl transition-transform active:scale-95 flex items-center justify-center gap-2.5 text-base"
          >
            <FaWhatsapp className="text-2xl" />
            <span>Comprar este producto por WhatsApp</span>
          </a>
        </div>

      </main>
    </div>
  );
}