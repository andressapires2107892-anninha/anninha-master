import React from "react";

const whatsappNumber = "5599999999999"; // Substitua pelo número desejado
const whatsappMessage = "Olá! Gostaria de falar com a Anninha.";
const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;

const FloatingWhatsapp: React.FC = () => (
  <a
    href={whatsappUrl}
    target="_blank"
    rel="noopener noreferrer"
    className="fixed bottom-6 right-6 z-[100] bg-pink-500 hover:bg-pink-600 text-white rounded-xl shadow-lg flex items-center px-8 py-4 gap-4 transition-colors duration-200 border-4 border-pink-700"
    aria-label="Fale conosco pelo WhatsApp"
    style={{ fontFamily: 'Comic Sans MS, Comic Sans, cursive' }}
  >
    <span className="flex items-center justify-center w-12 h-12 rounded-full bg-white shadow mr-2">
      <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32">
        <circle cx="16" cy="16" r="16" fill="#25D366" />
        <path d="M22.1 18.7c-.3-.2-1.7-.8-2-.9-.3-.1-.5-.1-.7.2-.2.3-.8 1-1 1.2-.2.2-.3.2-.6.1-.3-.1-1.2-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6.1-.1.3-.3.4-.5.1-.2.2-.3.3-.5.1-.2.1-.4 0-.5-.1-.1-.7-1.6-.9-2.2-.2-.6-.5-.5-.7-.5-.2 0-.4 0-.6 0-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5 0 1.5 1.1 2.9 1.2 3.1.1.2 2.1 3.2 5.1 4.3.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.8-.7 2-1.4.2-.7.2-1.3.2-1.4 0-.1-.3-.2-.6-.3z" fill="#fff" />
      </svg>
    </span>
    <span className="font-bold text-xl drop-shadow" style={{ fontFamily: 'Comic Sans MS, Comic Sans, cursive' }}>Fale Conosco</span>
  </a>
);

export default FloatingWhatsapp;
