import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { Link } from "wouter";

const programs = [
  {
    title: "Little Tigers",
    age: "Ages 4-6",
    description: "Building foundational motor skills, focus, and listening through fun, high-energy games and basic martial arts movements.",
    features: ["Coordination & Balance", "Listening Skills", "Stranger Safety", "Fun & Games"]
  },
  {
    title: "Children",
    age: "Ages 7-12",
    description: "Developing discipline, confidence, and respect while learning effective self-defense and traditional curriculum.",
    features: ["Self-Defense", "Goal Setting", "Bully Prevention", "Better Grades Focus"]
  },
  {
    title: "Teens & Adults",
    age: "Ages 13+",
    description: "A comprehensive workout for body and mind. Relieve stress, get fit, and learn practical self-defense techniques.",
    features: ["Fitness & Conditioning", "Stress Relief", "Practical Defense", "Traditional Forms"]
  }
];

export default function Classes() {
  return (
    <div className="min-h-screen py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="font-display text-5xl mb-4">OUR PROGRAMS</h1>
          <p className="text-xl text-muted-foreground">Classes tailored for every stage of life.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {programs.map((program, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className="bg-white rounded-3xl overflow-hidden shadow-lg border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-2xl flex flex-col"
            >
              <div className={`h-2 w-full ${i === 0 ? 'bg-yellow-400' : i === 1 ? 'bg-primary' : 'bg-black'}`} />
              
              <div className="p-8 flex-1 flex flex-col">
                <div className="mb-4">
                  <span className="text-xs font-bold tracking-wider text-muted-foreground uppercase border border-border rounded-full px-3 py-1">
                    {program.age}
                  </span>
                </div>
                
                <h3 className="font-display text-3xl mb-4">{program.title}</h3>
                <p className="text-muted-foreground mb-8 leading-relaxed">
                  {program.description}
                </p>

                <ul className="space-y-3 mb-8 flex-1">
                  {program.features.map((feature, j) => (
                    <li key={j} className="flex items-center gap-3">
                      <div className="bg-primary/10 text-primary rounded-full p-1">
                        <Check className="w-3 h-3" />
                      </div>
                      <span className="font-medium text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Link href="/book">
                  <button className="w-full py-3 border-2 border-primary text-primary hover:bg-primary hover:text-white transition-colors rounded-xl font-bold">
                    Join This Class
                  </button>
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
