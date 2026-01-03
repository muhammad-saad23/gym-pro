const About = () => (
    <div className="py-20 px-6 max-w-5xl mx-auto text-center">
      <h2 className="text-4xl font-black italic mb-8 uppercase">Why Titan Gym?</h2>
      <p className="text-zinc-400 text-lg mb-12 leading-relaxed">
        Founded in 2024, Titan Gym is more than just a workout space. It's a sanctuary for those who seek to redefine their physical and mental boundaries through science-backed training.
      </p>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
        <div><h4 className="text-3xl font-bold text-orange-500">10+</h4><p className="text-zinc-500 uppercase text-xs">Expert Trainers</p></div>
        <div><h4 className="text-3xl font-bold text-orange-500">50+</h4><p className="text-zinc-500 uppercase text-xs">Modern Machines</p></div>
        <div><h4 className="text-3xl font-bold text-orange-500">1k+</h4><p className="text-zinc-500 uppercase text-xs">Active Members</p></div>
        <div><h4 className="text-3xl font-bold text-orange-500">24/7</h4><p className="text-zinc-500 uppercase text-xs">Gym Access</p></div>
      </div>
    </div>
  );
  export default About;