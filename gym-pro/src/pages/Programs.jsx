import { Zap, Target, Heart, Flame } from 'lucide-react';

const programs = [
  { id: 1, title: 'Bodybuilding', icon: <Target />, desc: 'Hypertrophy-focused training for muscle mass.' },
  { id: 2, title: 'HIIT Cardio', icon: <Flame />, desc: 'High-intensity intervals to torch calories.' },
  { id: 3, title: 'Yoga & Flex', icon: <Heart />, desc: 'Improve mobility and mental clarity.' },
  { id: 4, title: 'Powerlifting', icon: <Zap />, desc: 'Master the big three: Squat, Bench, and Deadlift.' },
];

const Programs = () => (
  <div className="py-20 px-6 max-w-7xl mx-auto">
    <h2 className="text-5xl font-black italic mb-12 text-center uppercase tracking-tighter">
      Push Your <span className="text-orange-500">Limits</span>
    </h2>
    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
      {programs.map((p) => (
        <div key={p.id} className="p-8 bg-zinc-900 border border-zinc-800 rounded-2xl hover:border-orange-500 transition-all group cursor-pointer">
          <div className="text-orange-500 mb-4 group-hover:scale-110 transition-transform">
            {p.icon}
          </div>
          <h3 className="text-xl font-bold mb-2">{p.title}</h3>
          <p className="text-zinc-400 text-sm leading-relaxed">{p.desc}</p>
        </div>
      ))}
    </div>
  </div>
);
export default Programs;