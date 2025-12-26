import { motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight, Star, Shield, Users } from "lucide-react";
import matrixdojo from "../assets/matrixdojo.jpg"

export default function Home() {
  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        {/* Background Video/Image Overlay */}
        <div className="absolute inset-0 z-0">
           {/* Taekwondo scenic landscape */}
           <img 
            src="matrixdojo.jpg"
            alt="Martial arts silhouettes" 
            //className="w-full h-full object-cover opacity-20 grayscale"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background via-transparent to-background"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 2.5 }} // Delayed for intro animation
          >
            <h2 className="font-hand text-3xl md:text-4xl text-primary mb-4">Discover Your Strength</h2>
            <h1 className="font-display text-6xl md:text-8xl lg:text-9xl mb-6 text-foreground tracking-tight leading-none">
              MASTER<br/>THE ART
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10">
              Join a community dedicated to discipline, respect, and self-improvement through the ancient way of Taekwondo.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/book">
              {/*used to be px 8 py 4*/}
                <button className="px-40 py-6 bg-primary text-primary-foreground font-bold text-lg rounded-sm shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all flex items-center justify-center gap-2 group">
                  Book Your Free Class
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
              </Link>
              <Link href="/about">
                {/*<button className="px-8 py-4 border-2 border-foreground/10 hover:border-foreground/30 bg-white/50 backdrop-blur-sm text-foreground font-bold text-lg rounded-full transition-all">
                  Learn More
                </button>*/}
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-display text-4xl md:text-5xl mb-4">WHY CHOOSE US?</h2>
            <div className="h-1 w-20 bg-secondary mx-auto rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {[
              { 
                icon: <Shield className="w-12 h-12 text-primary" />, 
                title: "Expert Instruction",
                desc: "Learn directly from certified masters with decades of experience in traditional and modern Taekwondo."
              },
              { 
                icon: <Users className="w-12 h-12 text-secondary" />, 
                title: "Supportive Community",
                desc: "Train in an environment that fosters encouragement, respect, and family values for all ages."
              },
              { 
                icon: <Star className="w-12 h-12 text-yellow-500" />, 
                title: "Personal Growth",
                desc: "Develop confidence, discipline, and focus that extends far beyond the dojang floor."
              }
            ].map((feature, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className="p-8 rounded-2xl bg-background border border-border hover:shadow-xl hover:border-primary/20 transition-all duration-300 group"
              >
                <div className="mb-6 p-4 rounded-full bg-accent/50 w-fit group-hover:scale-110 transition-transform duration-300">
                  {feature.icon}
                </div>
                <h3 className="font-display text-2xl mb-3">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action Banner */}
      <section className="py-24 relative overflow-hidden bg-primary text-primary-foreground">
        <div className="absolute inset-0 opacity-10">
          <svg className="h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
            <path d="M0 100 C 20 0 50 0 100 100 Z" fill="currentColor" />
          </svg>
        </div>
        
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
          <h2 className="font-display text-4xl md:text-6xl mb-6">READY TO BEGIN?</h2>
          <p className="text-xl opacity-90 mb-10 font-light">
            Your first class is completely free. No commitment required. Come meet our instructors and see if our dojang is right for you.
          </p>
          <Link href="/book">
            <button className="px-10 py-5 bg-white text-primary font-bold text-xl rounded-full shadow-2xl hover:scale-105 transition-transform">
              Book Your Free Class
            </button>
          </Link>
        </div>
      </section>
    </div>
  );
}
