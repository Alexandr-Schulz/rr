"use client";

import React, { useState } from "react";
import Image from "next/image";
import Container from "@/components/ui/Container";
import { StarBorder } from "@/components/ui/star-border";

interface AccordionItemData {
  id: number;
  title: string;
  imageUrl: string;
}

const accordionItems: AccordionItemData[] = [
  {
    id: 1,
    title: "Sprachassistenz – barrierefrei",
    imageUrl: "/incl-voice.jpg",
  },
  {
    id: 2,
    title: "Bildgenerierung – verständlich",
    imageUrl: "/incl-image.jpg",
  },
  {
    id: 3,
    title: "Chatbot – lokal & inklusiv",
    imageUrl: "/incl-chatbot.jpg",
  },
  {
    id: 4,
    title: "Assistent – einfache Bedienung",
    imageUrl: "/incl-agent.jpg",
  },
  {
    id: 5,
    title: "Visuelles Verstehen – zugänglich",
    imageUrl: "/incl-vision.jpg",
  },
];

interface AccordionItemProps {
  item: AccordionItemData;
  isActive: boolean;
  onMouseEnter: () => void;
}

const AccordionItem = ({ item, isActive, onMouseEnter }: AccordionItemProps) => {
  const [src, setSrc] = useState<string>(item.imageUrl);
  return (
    <div
      className={`
        relative h-[480px] rounded-2xl overflow-hidden cursor-pointer
        transition-all duration-700 ease-in-out
        ${isActive ? "w-[520px]" : "w-[60px]"}
      `}
      onMouseEnter={onMouseEnter}
    >
      <Image
        src={src}
        alt={item.title}
        fill
        sizes="(max-width: 768px) 100vw, 520px"
        className="absolute inset-0 object-cover z-0"
        unoptimized
        onError={() => setSrc("/event-1.jpg")}
        priority={isActive}
      />
      <div className="absolute inset-0 bg-black/35 z-10" />
      
      {/* Dark overlay gradient at bottom for text - only on active */}
      {isActive && (
        <>
          {/* Gradient overlay at bottom */}
          <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-black/85 via-black/60 to-transparent z-15" />
          
          {/* Text at bottom */}
          <div className="absolute bottom-0 left-0 right-0 z-20 py-5 md:py-6 px-8 box-border overflow-hidden flex items-center justify-center">
            <div className="text-white text-xs md:text-sm font-semibold leading-snug text-center whitespace-normal w-full box-border">
              {item.title}
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default function InteractiveImageAccordion() {
  const [activeIndex, setActiveIndex] = useState<number>(4);

  const handleItemHover = (index: number) => {
    setActiveIndex(index);
  };

  return (
    <section id="interactive-accordion" className="bg-surface font-sans">
      <Container className="py-12 md:py-24">
        {/* Title and Subtitle - visible on all screens above cards */}
        <div className="text-center mb-16 md:mb-20 lg:mb-24">
          <h2 className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-foreground leading-tight tracking-tighter mb-6">
            Inklusion konkret
          </h2>
          <p className="text-lg md:text-xl lg:text-2xl text-muted-foreground max-w-3xl mx-auto px-6">
            Barrierefreiheit und Zugänglichkeit in jeder Funktion – verständlich, zugänglich und nutzbar für alle.
          </p>
        </div>

        {/* Cards Section */}
        <div className="flex justify-center">
          <div className="w-full max-w-7xl">
            <div className="flex flex-row items-center justify-center gap-2 md:gap-4 overflow-x-auto p-4 scrollbar-hide">
              {accordionItems.map((item, index) => (
                <AccordionItem
                  key={item.id}
                  item={item}
                  isActive={index === activeIndex}
                  onMouseEnter={() => handleItemHover(index)}
                />
              ))}
            </div>
            <div className="mt-8 text-center">
              <StarBorder size="md" glow contentClassName="h-11 px-6 flex items-center justify-center cursor-not-allowed opacity-70">
                Update folgt
              </StarBorder>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}


