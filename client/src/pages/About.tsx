import { motion } from "framer-motion";
import { Quote } from "lucide-react";

export default function About() {
  return (
    <div className="bg-background min-h-screen">
      {/* Header */}
      <div className="relative py-24 bg-primary text-primary-foreground overflow-hidden">
         <div className="absolute inset-0 opacity-10">
          <svg className="h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
             <path d="M0 0 L100 0 L100 80 Q 50 120 0 80 Z" fill="currentColor" />
          </svg>
        </div>
        <div className="relative max-w-7xl mx-auto px-4 text-center z-10">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-display text-5xl md:text-7xl mb-6"
          >
            OUR PHILOSOPHY
          </motion.h1>
          <p className="text-xl md:text-2xl font-light max-w-3xl mx-auto opacity-90">
            More than just kicking and punching. We build character through the way of the foot and fist.
          </p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-20 space-y-24">
        
        {/* The Master Section */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="absolute inset-0 bg-secondary/10 translate-x-4 translate-y-4 rounded-2xl" />
            {/* Master instructing students */}
            <img 
              src="https://images.unsplash.com/photo-1599058945522-28d584b6f0ff?q=80&w=2069&auto=format&fit=crop"
              alt="Master Instructor" 
              className="relative rounded-2xl shadow-xl w-full aspect-[4/5] object-cover grayscale hover:grayscale-0 transition-all duration-700"
            />
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <h2 className="font-display text-4xl text-foreground">Master Instructor Kim</h2>
            <div className="h-1 w-20 bg-secondary rounded-full" />
            <p className="text-lg leading-relaxed text-muted-foreground">
              With over 30 years of experience and a 7th Dan Black Belt, Master Kim brings authentic Taekwondo lineage directly from the Kukkiwon headquarters in Seoul.
            </p>
            <p className="text-lg leading-relaxed text-muted-foreground">
              His teaching philosophy centers on the belief that martial arts is a lifelong journey of self-discovery. He has trained thousands of students, producing national champions and, more importantly, outstanding citizens.
            </p>
            
            <div className="flex gap-4 pt-4">
              <div className="text-center p-4 bg-muted/50 rounded-lg">
                <div className="font-bold text-3xl text-primary">30+</div>
                <div className="text-sm">Years Exp</div>
              </div>
              <div className="text-center p-4 bg-muted/50 rounded-lg">
                <div className="font-bold text-3xl text-primary">7th</div>
                <div className="text-sm">Dan Black Belt</div>
              </div>
            </div>
          </motion.div>
        </section>

        {/* Values Section */}
        <section>
          <div className="text-center mb-16">
            <h2 className="font-display text-4xl mb-4">THE FIVE TENETS</h2>
            <p className="text-muted-foreground">The code we live by, inside and outside the dojang.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            {[
              { title: "Courtesy", korean: "Ye Ui" },
              { title: "Integrity", korean: "Yom Chi" },
              { title: "Perseverance", korean: "In Nae" },
              { title: "Self-Control", korean: "Guk Gi" },
              { title: "Indomitable Spirit", korean: "Baekjul Boolgool" }
            ].map((tenet, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-card border border-border p-6 rounded-xl text-center hover:border-primary hover:-translate-y-2 transition-all duration-300"
              >
                <div className="text-sm text-primary font-bold mb-1 uppercase tracking-widest">{tenet.korean}</div>
                <h3 className="font-display text-xl">{tenet.title}</h3>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Quote Section */}
        <section className="bg-primary/5 rounded-3xl p-12 text-center relative overflow-hidden">
          <Quote className="absolute top-8 left-8 text-primary/10 w-24 h-24" />
          <div className="relative z-10 max-w-2xl mx-auto">
            <p className="font-hand text-4xl md:text-5xl leading-tight mb-8 text-foreground">
              "A black belt is a white belt who never gave up."
            </p>
            <cite className="not-italic font-bold text-primary">— Grand Master Jhoon Rhee</cite>
          </div>
        </section>

      </div>
    </div>
  );
}
