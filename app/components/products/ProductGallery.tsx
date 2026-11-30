"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";

export default function ProductGallery({ images, productName }: { images: string[], productName: string }) {
  const [activeImage, setActiveImage] = useState(0);
  
  const [isMounted, setIsMounted] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  
  const [zoomLevel, setZoomLevel] = useState(1); 
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  
  const dragStart = useRef({ x: 0, y: 0 });
  const mouseMoved = useRef(false); 
  
  // New ref to measure the container and image size
  const containerRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);

  const openModal = () => {
    setIsMounted(true);
    setTimeout(() => setIsAnimating(true), 10);
  };

  const closeModal = () => {
    if (mouseMoved.current) return;
    setIsAnimating(false);
    setTimeout(() => {
      setIsMounted(false);
      setZoomLevel(1);
      setPosition({ x: 0, y: 0 });
    }, 300);
  };

  // Helper function to keep numbers within a min and max
  const clamp = (value: number, min: number, max: number) => {
    return Math.min(Math.max(value, min), max);
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    mouseMoved.current = false; 
    if (zoomLevel === 1) return;
    setIsDragging(true);
    dragStart.current = { x: e.clientX - position.x, y: e.clientY - position.y };
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging || !containerRef.current || !imageRef.current) return;
    
    // 1. Calculate raw new position
    let newX = e.clientX - dragStart.current.x;
    let newY = e.clientY - dragStart.current.y;

    // 2. Detect if it's a drag or a click
    const dx = e.clientX - (dragStart.current.x + position.x);
    const dy = e.clientY - (dragStart.current.y + position.y);
    if (Math.abs(dx) > 3 || Math.abs(dy) > 3) {
      mouseMoved.current = true;
    }

    // 3. Calculate the boundaries
    const containerRect = containerRef.current.getBoundingClientRect();
    const imageRect = imageRef.current.getBoundingClientRect();
    
    // How far can the image move before its edge hits the container edge?
    // We divide by 2 because the image scales from the center.
    const maxX = Math.max(0, (imageRect.width * zoomLevel - containerRect.width) / 2);
    const maxY = Math.max(0, (imageRect.height * zoomLevel - containerRect.height) / 2);

    // 4. Clamp the position so it doesn't go past the boundaries
    // If maxX is 0 (image is smaller than screen), lock it to center (0)
    newX = clamp(newX, -maxX, maxX);
    newY = clamp(newY, -maxY, maxY);

    setPosition({ x: newX, y: newY });
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleZoomClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (mouseMoved.current) return; 

    if (zoomLevel === 1) setZoomLevel(1.5);
    else if (zoomLevel === 1.5) setZoomLevel(2);
    else {
      setZoomLevel(1);
      setPosition({ x: 0, y: 0 });
    }
  };

  useEffect(() => {
    if (isMounted) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "unset";
    return () => { document.body.style.overflow = "unset"; };
  }, [isMounted]);

  const renderGallery = () => (
    <div className="flex flex-col gap-4">
      <div onClick={openModal} className="relative w-full aspect-square bg-[#F4EFE6] rounded-sm overflow-hidden cursor-zoom-in group">
        <Image src={images[activeImage]} alt={productName} fill className="object-cover transition-transform duration-500 group-hover:scale-105" priority />
        <div className="absolute top-4 left-4 bg-white/90 px-3 py-1 text-xs font-medium text-[#173F40]">
          {activeImage + 1} / {images.length}
        </div>
      </div>
      <div className="grid grid-cols-3 gap-4">
        {images.map((img, index) => (
          <div key={index} onClick={() => setActiveImage(index)} className={`relative aspect-square bg-[#F4EFE6] rounded-sm overflow-hidden cursor-pointer transition-all ${activeImage === index ? "border-2 border-[#173F40]" : "hover:opacity-80 border-2 border-transparent"}`}>
            <Image src={img} alt={`${productName} view ${index + 1}`} fill className="object-cover" />
          </div>
        ))}
      </div>
    </div>
  );

  if (!isMounted) return renderGallery();

  return (
    <>
      {renderGallery()}

      <div 
        onClick={closeModal}
        className={`fixed inset-0 z-[100] bg-[#173F40]/95 flex items-center justify-center overflow-hidden transition-all duration-300 ease-in-out ${isAnimating ? "opacity-100 backdrop-blur-sm" : "opacity-0 backdrop-blur-none"}`}
      >
        <div className="absolute top-6 left-6 right-6 flex justify-between items-center z-50 pointer-events-none">
          <div className="text-white/70 text-sm bg-white/10 px-3 py-1 rounded-full backdrop-blur-md pointer-events-auto">
            {Math.round(zoomLevel * 100)}%
          </div>
          <button onClick={closeModal} className="pointer-events-auto text-white/70 hover:text-white transition-colors bg-white/10 hover:bg-white/20 p-2 rounded-full">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

       
        <div 
          ref={containerRef}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
          onClick={(e) => e.stopPropagation()} 
          className={`relative flex items-center justify-center w-full h-full
            ${zoomLevel > 1 ? (isDragging ? "cursor-grabbing" : "cursor-grab") : "cursor-zoom-in"}
          `}
        >
          <div
            onClick={handleZoomClick}
            style={{
              transform: `translate(${position.x}px, ${position.y}px) scale(${zoomLevel})`,
              transition: isDragging ? "none" : "transform 0.3s cubic-bezier(0.25, 1, 0.5, 1)", 
            }}
            className="relative origin-center will-change-transform"
          >
          
            <Image
              ref={imageRef}
              src={images[activeImage]}
              alt={productName}
              width={1200} 
              height={1200}
              draggable={false}
              className="max-h-[85vh] w-auto h-auto object-contain shadow-2xl rounded-sm pointer-events-none"
            />
          </div>
        </div>
        
        <p className={`absolute bottom-6 left-0 right-0 text-center text-white/50 text-xs transition-opacity duration-300 ${isAnimating ? "opacity-100" : "opacity-0"}`}>
          {zoomLevel === 1 && "Click image to zoom in"}
          {zoomLevel === 1.5 && "Click again for 200% • Drag to pan"}
          {zoomLevel === 2 && "Max zoom • Drag to pan • Click to reset"}
        </p>
      </div>
    </>
  );
}