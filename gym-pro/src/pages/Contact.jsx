import { MapPin, Phone, Clock } from 'lucide-react';

const Contact = () => (
  <div className="py-20 px-6 max-w-7xl mx-auto grid md:grid-cols-2 gap-16">
    <div>
      <h2 className="text-5xl font-black italic mb-6 uppercase">Get In <span className="text-orange-500">Touch</span></h2>
      <p className="text-zinc-400 mb-8">Ready to start your journey? Visit us or drop a message below.</p>
      <div className="space-y-6">
        <div className="flex items-center gap-4"><MapPin className="text-orange-500"/> 123 Iron Street, Muscle City</div>
        <div className="flex items-center gap-4"><Phone className="text-orange-500"/> +1 (555) 000-TITAN</div>
        <div className="flex items-center gap-4"><Clock className="text-orange-500"/> Open 24 Hours / 7 Days</div>
      </div>
    </div>
    <form className="bg-zinc-900 p-8 rounded-2xl border border-zinc-800 space-y-4">
      <input type="text" placeholder="Name" className="w-full p-4 bg-zinc-950 border border-zinc-800 rounded focus:border-orange-500 outline-none" />
      <input type="email" placeholder="Email" className="w-full p-4 bg-zinc-950 border border-zinc-800 rounded focus:border-orange-500 outline-none" />
      <textarea placeholder="Message" className="w-full p-4 bg-zinc-950 border border-zinc-800 rounded h-32 focus:border-orange-500 outline-none"></textarea>
      <button className="w-full py-4 bg-orange-500 text-black font-bold uppercase hover:bg-orange-600 transition">Send Message</button>
    </form>
  </div>
);
export default Contact;