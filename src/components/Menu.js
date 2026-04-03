"use client";
import Image from 'next/image';
import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { useCart } from '@/context/CartContext';
import { Plus, ShoppingCart } from 'lucide-react';

export default function Menu() {
  const [dishes, setDishes] = useState([]);
  const { addToCart } = useCart();

  useEffect(() => {
    async function fetchDishes() {
      const res = await fetch('/api/dishes');
      const data = await res.json();
      setDishes(data);
    }
    fetchDishes();
  }, []);

  const categories = [...new Set(dishes.map(d => d.category))];

  return (
    <section id="menu" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-primary font-bold tracking-widest uppercase text-sm mb-2 block">Our Dynamic Menu</span>
          <h2 className="text-4xl md:text-6xl font-display font-black">Carbs & Grill <span className="text-primary">Specials</span></h2>
          <div className="w-24 h-2 bg-secondary mx-auto mt-4 rounded-full"></div>
        </motion.div>

        {categories.map((cat, catIdx) => (
          <div key={cat} className="mb-20">
            <motion.h3 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-3xl font-display font-bold mb-10 border-l-8 border-secondary pl-6 uppercase tracking-widest"
            >
              {cat}
            </motion.h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {dishes.filter(d => d.category === cat).map((item, idx) => (
                <MenuItem key={item._id} item={item} cat={cat} idx={idx} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

const specificImages = {
  // Fried items (Dark Red)
  "chicken cutlet": "https://placehold.co/600x400/800000/FFF?text=Chicken\\nCutlet&font=montserrat",
  "chicken pakoda": "https://placehold.co/600x400/800000/FFF?text=Chicken\\nPakoda&font=montserrat",
  "chicken koliwada": "https://placehold.co/600x400/800000/FFF?text=Chicken\\nKoliwada&font=montserrat",
  
  // Kebabs (Brown/Grill)
  "chicken russian kebabs": "https://placehold.co/600x400/5C4033/FFF?text=Chicken\\nRussian+Kebabs&font=montserrat",
  "chicken reshmi kebabs": "https://placehold.co/600x400/5C4033/FFF?text=Chicken\\nReshmi+Kebabs&font=montserrat",
  "royal kebabs": "https://placehold.co/600x400/5C4033/FFF?text=Royal\\nKebabs&font=montserrat",
  "chicken seekh kebab roll": "https://placehold.co/600x400/5C4033/FFF?text=Seekh+Kebab\\nRoll&font=montserrat",
  "chicken tikka": "https://placehold.co/600x400/5C4033/FFF?text=Chicken\\nTikka&font=montserrat",

  // Biryani (Gold/Yellow)
  "chicken dum biryani": "https://placehold.co/600x400/D4AF37/111?text=Chicken\\nDum+Biryani&font=montserrat",
  "chicken lucknowi biryani": "https://placehold.co/600x400/D4AF37/111?text=Chicken\\nLucknowi+Biryani&font=montserrat",
  "mutton dum biryani": "https://placehold.co/600x400/D4AF37/111?text=Mutton\\nDum+Biryani&font=montserrat",
  "mutton mandi": "https://placehold.co/600x400/D4AF37/111?text=Mutton\\nMandi&font=montserrat",

  // Curries (Orange/Spicy)
  "chicken handi": "https://placehold.co/600x400/D35400/FFF?text=Chicken\\nHandi&font=montserrat",
  "mutton rogan josh": "https://placehold.co/600x400/D35400/FFF?text=Mutton\\nRogan+Josh&font=montserrat",

  // Desserts (Pink/Sweet)
  "gulab jamun": "https://placehold.co/600x400/E91E63/FFF?text=Gulab\\nJamun&font=montserrat",
  "shahi tukda": "https://placehold.co/600x400/E91E63/FFF?text=Shahi\\nTukda&font=montserrat",
  "gajar halwa": "https://placehold.co/600x400/E91E63/FFF?text=Gajar\\nHalwa&font=montserrat"
};

function getDishImage(name) {
  const cleanName = name.trim().toLowerCase();
  
  if (specificImages[cleanName]) {
    return specificImages[cleanName];
  }
  
  return "/hero.png";
}

function MenuItem({ item, cat, idx }) {
  const { addToCart } = useCart();
  const dishImg = getDishImage(item.name);
  const [imgSrc, setImgSrc] = useState(dishImg);

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.9, y: 20 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: idx * 0.1 }}
      className="group bg-white rounded-[2rem] p-6 shadow-xl border border-gray-100 hover:shadow-2xl transition duration-500 hover:-translate-y-2 flex flex-col h-full relative"
    >
      <div className="relative w-full aspect-square mb-6 overflow-hidden rounded-[1.5rem] bg-gray-50">
        <Image 
          src={imgSrc} 
          alt={item.name} 
          fill 
          className="object-cover group-hover:scale-110 transition duration-500"
          onError={() => setImgSrc("/hero.png")}
        />
      </div>
      
      <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition">{item.name}</h3>
      <p className="text-gray-500 text-[12px] mb-4">{item.description || `Aromatic ${cat.toLowerCase()} with premium ingredients.`}</p>
      
      <div className="flex justify-between items-center mt-auto pt-4 border-t border-gray-50">
        <span className="text-2xl font-black text-primary">{item.price}</span>
        <button 
          onClick={() => addToCart(item)}
          className="bg-secondary text-black p-3 rounded-2xl hover:bg-black hover:text-white transition shadow-lg flex items-center gap-2 group/btn"
        >
           <Plus className="w-5 h-5 group-hover/btn:rotate-90 transition" />
           <span className="text-xs font-bold uppercase hidden group-hover:inline">Select</span>
        </button>
      </div>
    </motion.div>
  );
}

