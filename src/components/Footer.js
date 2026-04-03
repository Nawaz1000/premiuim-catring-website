import Link from 'next/link';

export default function Footer() {
  return (
    <footer id="contact" className="bg-black text-white pt-24 pb-12 overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 relative z-10">
        
        {/* Brand Info */}
        <div className="space-y-6">
          <Link href="/" className="text-2xl font-bold font-display">
            CATERING<span className="text-secondary">PREMIUM</span>
          </Link>
          <p className="text-gray-400 text-sm leading-relaxed">
            Leading the way in premium catering and fine dining. We transform every meal into an unforgettable celebration of taste.
          </p>
          <div className="flex gap-4">
             {['fb', 'ig', 'tw', 'li'].map(s => (
               <div key={s} className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-secondary hover:text-black transition cursor-pointer">
                 {s.toUpperCase()}
               </div>
             ))}
          </div>
        </div>

        {/* Quick Links */}
        <div className="space-y-6">
           <h4 className="text-xl font-bold text-secondary">Quick Links</h4>
           <ul className="space-y-4 text-gray-400">
             <li><Link href="#home" className="hover:text-white transition">Home</Link></li>
             <li><Link href="#menu" className="hover:text-white transition">Menu</Link></li>
             <li><Link href="#about" className="hover:text-white transition">About Us</Link></li>
             <li><Link href="#contact" className="hover:text-white transition">Contact</Link></li>
           </ul>
        </div>

        {/* Contact Info */}
        <div className="space-y-6">
           <h4 className="text-xl font-bold text-secondary">Contact Us</h4>
           <ul className="space-y-4 text-gray-400">
             <li className="flex items-center gap-3">
               <span className="text-secondary">📍</span> 123 Gourmet Street, Foodie City
             </li>
             <li className="flex items-center gap-3">
               <span className="text-secondary">📞</span> +1 234 567 890
             </li>
             <li className="flex items-center gap-3">
               <span className="text-secondary">📧</span> hello@cateringpremium.com
             </li>
           </ul>
        </div>

        {/* Newsletter */}
        <div className="space-y-6">
           <h4 className="text-xl font-bold text-secondary">Newsletter</h4>
           <p className="text-gray-400 text-sm">Subscribe for the latest menus and offers.</p>
           <form className="flex">
             <input 
               type="email" 
               placeholder="Email Address" 
               className="bg-white/10 border border-white/20 rounded-l-2xl px-4 py-3 w-full focus:outline-none focus:border-secondary transition"
             />
             <button className="bg-secondary text-black px-4 py-3 rounded-r-2xl font-bold hover:bg-yellow-400 transition transform -translate-x-1">
               Join
             </button>
           </form>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 mt-20 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center text-gray-500 text-sm gap-4">
         <p>© 2026 Catering Premium. All rights reserved.</p>
         <div className="flex gap-8">
           <Link href="#" className="hover:text-white">Privacy Policy</Link>
           <Link href="#" className="hover:text-white">Terms of Service</Link>
         </div>
      </div>

      {/* Background Glow */}
      <div className="absolute -bottom-20 -left-20 w-96 h-96 bg-primary/10 rounded-full blur-3xl -z-0"></div>
    </footer>
  );
}
