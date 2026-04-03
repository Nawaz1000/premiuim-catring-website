import Image from 'next/image';

export default function About() {
  return (
    <section id="about" className="py-24 bg-gray-50 overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        
        {/* Gallery / Image Grid */}
        <div className="relative">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-4 pt-12">
               <div className="relative rounded-[2rem] overflow-hidden aspect-[3/4] shadow-2xl">
                 <Image src="https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a?auto=format&fit=crop&q=80&w=600" alt="Biryani Catering" fill className="object-cover" />
               </div>
               <div className="relative rounded-[2rem] overflow-hidden aspect-square shadow-2xl">
                 <Image src="https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&q=80&w=600" alt="Kebabs Catering" fill className="object-cover" />
               </div>
            </div>
            <div className="space-y-4">
               <div className="relative rounded-[2rem] overflow-hidden aspect-square shadow-2xl">
                 <Image src="https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&q=80&w=600" alt="Premium Curries" fill className="object-cover" />
               </div>
               <div className="relative rounded-[2rem] overflow-hidden aspect-[3/4] shadow-2xl">
                 <Image src="https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&q=80&w=600" alt="Healthy Plating" fill className="object-cover" />
               </div>
            </div>
          </div>
          
          {/* Floating Badge */}
          <div className="absolute top-1/2 -right-10 transform -translate-y-1/2 bg-white p-8 rounded-[3rem] shadow-[0_50px_100px_rgba(0,0,0,0.1)] border-t-8 border-primary text-center hidden md:block">
             <p className="text-5xl font-black text-primary">15+</p>
             <p className="text-xs font-bold uppercase tracking-widest text-gray-400">Years Excellence</p>
          </div>
        </div>

        {/* Text Content */}
        <div>
          <span className="text-primary font-bold tracking-widest uppercase text-sm mb-4 block underline decoration-secondary decoration-4 underline-offset-8">Our Journey</span>
          <h2 className="text-4xl md:text-6xl font-display font-black leading-tight mb-8">Crafting Memories Through <span className="text-primary">Exceptional Taste</span></h2>
          
          <div className="space-y-6 text-lg text-gray-600">
            <p>
              At Catering Premium, we believe that every event is a story waiting to be told through the universal language of food. Our team of world-class chefs brings passion, creativity, and precision to every dish we serve.
            </p>
            <p>
              From meticulously sourced organic ingredients to avant-garde plating techniques, we push the boundaries of traditional catering to deliver an unforgettable sensory experience.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-2 gap-8">
            <div className="flex items-center gap-4">
               <div className="w-12 h-12 bg-secondary/20 rounded-2xl flex items-center justify-center text-primary text-2xl">🥗</div>
               <p className="font-bold">Organic Ingredients</p>
            </div>
            <div className="flex items-center gap-4">
               <div className="w-12 h-12 bg-secondary/20 rounded-2xl flex items-center justify-center text-primary text-2xl">👨‍🍳</div>
               <p className="font-bold">Expert Chefs</p>
            </div>
            <div className="flex items-center gap-4">
               <div className="w-12 h-12 bg-secondary/20 rounded-2xl flex items-center justify-center text-primary text-2xl">🚚</div>
               <p className="font-bold">Fast Delivery</p>
            </div>
            <div className="flex items-center gap-4">
               <div className="w-12 h-12 bg-secondary/20 rounded-2xl flex items-center justify-center text-primary text-2xl">🏆</div>
               <p className="font-bold">Award Winning</p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
