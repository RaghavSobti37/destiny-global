import Image from 'next/image'
import Link from 'next/link'

export default function HeroSection() {
  return (
    <section className="relative w-full md:aspect-video bg-black text-white overflow-hidden flex items-center">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <Image 
          src="/hero-2026.jpeg" 
          alt="Hero background" 
          fill
          sizes="100vw"
          quality={90}
          className="w-full h-full object-cover md:object-contain md:object-right"
          priority
        />
      </div>
      
      {/* Fade Gradient Overlay (left to right, 100% to 0% opacity) */}
      <div className="absolute inset-0" style={{
        background: 'linear-gradient(to right, rgba(0, 0, 0, 1) 0%, rgba(0, 0, 0, 0) 100%)'
      }}></div>
      
      {/* Content */}
      <div className="w-full relative z-10 py-12 md:py-16">
        <div className="container-custom flex items-stretch">
          {/* Left content - matches product card left margin */}
          <div className="flex-1 min-w-0">
            <div className="max-w-4xl">
              {/* Main Heading */}
              <h1 className="heading-hero mb-6 font-bold leading-tight text-white" style={{ fontSize: 'min(7vw, 56px)' }}>
                <span className="whitespace-nowrap">FROM INDIAN FARMS TO</span><br />
                <span className="slight-italic" style={{ color: '#fcb040' }}>GLOBAL TABLES</span>
              </h1>
              
              {/* Subtext */}
              <p className="text-base md:text-lg lg:text-xl mb-8 opacity-95">
                Exporting Premium Indian<br />
                Dehydrated Powders
              </p>
              
              {/* Buttons */}
              <div className="flex flex-col sm:flex-row flex-wrap gap-4">
                <Link href="/products" className="btn-primary inline-block text-center px-8 py-3 md:px-10 md:py-4">
                  VIEW FULL CATALOG
                </Link>
                <Link href="/contact" className="btn-primary inline-block text-center px-8 py-3 md:px-10 md:py-4">
                  REQUEST A QUOTE
                </Link>
              </div>
              
            </div>
          </div>
          
        </div>
      </div>
    </section>
  )
}
