"use client"

import { useState } from "react"
import Image from "next/image"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { cn } from "@/lib/utils"

interface ProductImageCarouselProps {
  images: string[]
  productName: string
}

export function ProductImageCarousel({ images: rawImages, productName }: ProductImageCarouselProps) {
  // Algunos productos repiten la misma foto en la lista
  const images = rawImages.filter((src, i) => src && rawImages.indexOf(src) === i)
  const [currentIndex, setCurrentIndex] = useState(0)
  const many = images.length > 1

  const goToPrevious = () => setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1))
  const goToNext = () => setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1))

  return (
    <div className="space-y-3">
      <div className="relative aspect-square overflow-hidden rounded-3xl bg-[#f3f5f9]">
        <Image
          src={images[currentIndex] || "/placeholder.svg"}
          alt={`${productName}, foto ${currentIndex + 1}`}
          fill
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="object-contain p-6 mix-blend-multiply"
          priority
        />

        {many && (
          <>
            <button
              type="button"
              className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white text-brand-dark shadow-md transition-colors hover:bg-brand hover:text-white"
              onClick={goToPrevious}
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              <span className="sr-only">Foto anterior</span>
            </button>
            <button
              type="button"
              className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white text-brand-dark shadow-md transition-colors hover:bg-brand hover:text-white"
              onClick={goToNext}
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
              <span className="sr-only">Foto siguiente</span>
            </button>
          </>
        )}
      </div>

      {many && (
        <div className="grid grid-cols-5 gap-2">
          {images.map((image, index) => (
            <button
              key={image}
              type="button"
              onClick={() => setCurrentIndex(index)}
              aria-label={`Ver foto ${index + 1}`}
              aria-pressed={currentIndex === index}
              className={cn(
                "relative aspect-square overflow-hidden rounded-xl bg-[#f3f5f9] ring-2 transition",
                currentIndex === index ? "ring-brand" : "ring-transparent hover:ring-brand/30",
              )}
            >
              <Image src={image} alt="" fill sizes="120px" className="object-contain p-1.5 mix-blend-multiply" />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
