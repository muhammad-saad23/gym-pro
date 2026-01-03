import { motion } from 'framer-motion';
import { ArrowRight, Play, CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="overflow-x-hidden">
      {/* HERO SECTION */}
      <section className="relative min-h-[90vh] flex items-center px-6 lg:px-20">
        {/* Background Decorative Element */}
        <div className="absolute top-0 right-0 w-1/2 h-full bg-orange-500/10 skew-x-[-12deg] translate-x-20 z-0 hidden lg:block" />
        
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center z-10">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-orange-500 font-bold tracking-widest uppercase text-sm mb-4 block">
              Evolution Starts Here
            </span>
            <h1 className="text-6xl md:text-8xl font-black italic uppercase leading-[0.9] mb-6">
              WORK HARD <br /> 
              <span className="text-zinc-800 outline-text">STAY FIT</span>
            </h1>
            <p className="text-zinc-400 text-lg max-w-md mb-8 leading-relaxed">
              Premium fitness experience designed to push you beyond your limits. 
              Join the elite community of Titan Gym today.
            </p>
            
            <div className="flex flex-wrap gap-4">
              <Link to="/programs" className="bg-orange-500 text-black px-8 py-4 font-bold flex items-center gap-2 hover:bg-white transition-all group">
                GET STARTED <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <button className="border border-zinc-700 px-8 py-4 font-bold flex items-center gap-2 hover:bg-zinc-800 transition">
                <Play size={20} fill="currentColor" /> WATCH PROMO
              </button>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative hidden lg:block"
          >
            {/* Placeholder for a Hero Image */}
            <div className="w-full h-[600px] bg-zinc-900 rounded-3xl border border-zinc-800 overflow-hidden relative">
               <img 
                src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80" 
                alt="Gym Training" 
                className="w-full h-full object-cover opacity-60 hover:scale-105 transition-transform duration-700"
               />
               <div className="absolute bottom-6 left-6 bg-zinc-950/90 p-6 border-l-4 border-orange-500 backdrop-blur-sm">
                  <p className="text-2xl font-black italic">"NO PAIN NO GAIN"</p>
                  <p className="text-zinc-500 text-sm italic">- The Titan Creed</p>
               </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* QUICK FEATURES SECTION */}
      <section className="py-20 bg-zinc-900/30 border-y border-zinc-900">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-12">
          {[
            { title: "Personal Training", desc: "Expert coaches dedicated to your success." },
            { title: "Nutrition Plans", desc: "Custom meal prep guides for peak performance." },
            { title: "24/7 Access", desc: "Train on your schedule, anytime, anywhere." }
          ].map((feature, idx) => (
            <div key={idx} className="flex gap-4">
              <CheckCircle className="text-orange-500 shrink-0" size={28} />
              <div>
                <h3 className="text-xl font-bold mb-2 uppercase italic">{feature.title}</h3>
                <p className="text-zinc-500 text-sm leading-relaxed">{feature.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;