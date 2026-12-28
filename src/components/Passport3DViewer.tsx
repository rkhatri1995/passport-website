"use client";

import React, { useRef, useEffect, useState } from "react";

interface Passport3DViewerProps {
  onApplyClick?: () => void;
}

type CardType = "blue" | "red" | "white";

export default function Passport3DViewer({ onApplyClick }: Passport3DViewerProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const cardsHolderRef = useRef<HTMLDivElement>(null);
  const [activeCard, setActiveCard] = useState<CardType>("blue");

  useEffect(() => {
    const stage = stageRef.current;
    const cardsHolder = cardsHolderRef.current;
    if (!stage || !cardsHolder) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!reducedMotion && window.matchMedia("(pointer: fine)").matches) {
      const handlePointerMove = (event: PointerEvent) => {
        const rect = stage.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width - 0.5;
        const y = (event.clientY - rect.top) / rect.height - 0.5;

        const tiltX = -y * 10;
        const tiltY = x * 14;
        cardsHolder.style.transform = `rotateX(${tiltX}deg) rotateY(${tiltY}deg)`;
      };

      const handlePointerLeave = () => {
        cardsHolder.style.transform = "rotateX(0deg) rotateY(0deg)";
      };

      stage.addEventListener("pointermove", handlePointerMove);
      stage.addEventListener("pointerleave", handlePointerLeave);

      return () => {
        stage.removeEventListener("pointermove", handlePointerMove);
        stage.removeEventListener("pointerleave", handlePointerLeave);
      };
    }
  }, []);

  // Determine slot for each card based on activeCard
  const getSlot = (card: CardType): "left" | "center" | "right" => {
    if (activeCard === "red") {
      if (card === "red") return "center";
      if (card === "blue") return "left";
      return "right";
    }
    if (activeCard === "white") {
      if (card === "white") return "center";
      if (card === "blue") return "right";
      return "left";
    }
    // Default: Blue is in center
    if (card === "blue") return "center";
    if (card === "red") return "left";
    return "right";
  };

  return (
    <div
      ref={stageRef}
      className="stage-3d w-full h-full max-h-[420px] overflow-hidden select-none"
      aria-label="Interactive 3D passport concept cards"
      onMouseLeave={() => setActiveCard("blue")}
    >
      {/* Background ambient lighting and orbital ellipse rings */}
      <div className="stage-glow" />
      <div className="stage-orbit" />

      {/* 3D Cards Container */}
      <div ref={cardsHolderRef} className="stage-cards-holder">
        {/* Maroon Diplomatic Passport */}
        <div
          className={`passport-card slot-${getSlot("red")} group hover:brightness-105`}
          onMouseEnter={() => setActiveCard("red")}
          onClick={() => {
            setActiveCard("red");
            onApplyClick?.();
          }}
        >
          <img
            src="/assets/diplomatic-demo.png"
            alt="Diplomatic Passport (Maroon)"
            className="w-full h-full object-contain transition-transform duration-300"
          />
        </div>

        {/* Navy Blue Ordinary Passport (Default Center) */}
        <div
          className={`passport-card slot-${getSlot("blue")} group hover:brightness-105`}
          onMouseEnter={() => setActiveCard("blue")}
          onClick={() => {
            setActiveCard("blue");
            onApplyClick?.();
          }}
        >
          <img
            src="/assets/ordinary-demo.png"
            alt="Ordinary Passport (Navy Blue)"
            className="w-full h-full object-contain transition-transform duration-300"
          />
        </div>

        {/* White Official Passport */}
        <div
          className={`passport-card slot-${getSlot("white")} group hover:brightness-105`}
          onMouseEnter={() => setActiveCard("white")}
          onClick={() => {
            setActiveCard("white");
            onApplyClick?.();
          }}
        >
          <img
            src="/assets/official-demo.png"
            alt="Official Passport (White)"
            className="w-full h-full object-contain transition-transform duration-300"
          />
        </div>
      </div>
    </div>
  );
}
