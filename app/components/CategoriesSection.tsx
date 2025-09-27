"use client";

import React from "react";
import Image from "next/image";
import ProductShowcase from "./ProductShowcase";
import { productsData } from "./ProductsData";

const categories = [
  {
    id: "macacao",
    name: "Conjuntos Perfeitos",
    images: [
      "/reiszz00191.jpg",
      "/reiszz00192.jpg",
      "/reiszz00195.jpg",
      "/reiszz00199.jpg",
      "/reiszz00216.jpg",
      "/reiszz00221.jpg",
      "/reiszz00227.jpg",
      "/reiszz00230.jpg",
      "/reiszz00264.jpg",
      "/reiszz00266.jpg",
      "/reiszz00267.jpg"
    ],
    description: "Combinadinho peplum lastex listras preto todo em crepe, ideal para festas, aniversários e passeios no shopping. A saia acompanha short embutido para maior conforto."
  },
  {
    id: "pijamas",
    name: "Pijamas", 
    image: "", // imagem removida
    description: "Macios e aconchegantes para noites tranquilas"
  },
  {
    id: "calcinhas",
    name: "Calcinhas",
    image: "/public/kit-calcinhas.jpg", 
    description: "Delicadas e confortáveis para o dia a dia"
  },
  {
    id: "vestidos-festa",
    name: "Vestidos de Festa",
    image: "/IMG-20250916-WA0018.jpg",
    description: "Elegantes para ocasiões especiais"
  },
  {
    id: "vestidos-casual", 
    name: "Vestidos Casuais",
    image: "/IMG-20250916-WA0030.jpg",
    description: "Estilosos e práticos para o cotidiano"
  }
];

const CategoriesSection: React.FC = () => {
  const scrollToCategory = (categoryId: string) => {
    const element = document.getElementById(categoryId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      {/* Seção de Navegação das Categorias */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">
              Nossas Categorias
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Descubra nossa coleção completa de roupas infantis, cuidadosamente selecionadas para o conforto e estilo das pequenas.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {categories.map((category) => (
              <div
                key={category.id}
                onClick={() => scrollToCategory(category.id)}
                className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow cursor-pointer overflow-hidden group"
              >
                {category.images ? (
                  <div className="relative h-48 overflow-hidden bg-gradient-to-br from-pink-100 to-purple-100 flex items-center justify-center">
                    <div className="w-full h-full flex items-center justify-center">
                      <div className="w-full h-full flex overflow-x-auto scrollbar-hide">
                        {category.images.map((img, idx) => (
                          <div key={idx} className="min-w-full h-48 flex-shrink-0 flex items-center justify-center">
                            <Image
                              src={img}
                              alt={category.name}
                              fill
                              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                              className="object-cover rounded-lg"
                              priority={idx === 0}
                              quality={85}
                            />
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="relative h-48 overflow-hidden bg-gradient-to-br from-pink-100 to-purple-100">
                    {category.image && (
                      <Image
                        src={category.image}
                        alt={category.name}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                        priority={true}
                        quality={85}
                      />
                    )}
                    <div className="absolute inset-0 bg-black bg-opacity-20 group-hover:bg-opacity-30 transition-opacity flex items-center justify-center" style={{display: 'none'}}>
                      <span className="text-4xl text-pink-400">🛍️</span>
                    </div>
                  </div>
                )}
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">
                    {category.name}
                  </h3>
                  <p className="text-gray-600">{category.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Seções de Produtos por Categoria */}
      {categories.map((category) => (
        <ProductShowcase
          key={category.id}
          categoryId={category.id}
          categoryName={category.name}
          products={productsData[category.id] || []}
        />
      ))}
    </>
  );
};

export default CategoriesSection;
