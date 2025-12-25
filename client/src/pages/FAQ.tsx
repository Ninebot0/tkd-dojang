import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { motion } from "framer-motion";

const faqs = [
  {
    question: "What age can my child start Taekwondo?",
    answer: "We accept students as young as 4 years old in our 'Little Tigers' program. This program focuses on coordination, listening skills, and basic discipline in a fun, safe environment."
  },
  {
    question: "Do I need to be in shape to start?",
    answer: "Absolutely not! Taekwondo is a journey of self-improvement. Our classes are designed to help you get fit at your own pace. You don't need to be flexible or strong to begin – that comes with training!"
  },
  {
    question: "How often should I attend classes?",
    answer: "For beginners, we recommend attending 2 classes per week to see consistent progress. As you advance in rank, you may want to train more frequently to master more complex techniques."
  },
  {
    question: "What should I wear to my first free class?",
    answer: "Comfortable workout clothes like sweatpants and a t-shirt are perfect. You don't need a uniform (Dobok) for your trial class. We train barefoot on mats."
  },
  {
    question: "How long does it take to get a Black Belt?",
    answer: "On average, it takes about 3-4 years of consistent training to earn a 1st Dan Black Belt. However, everyone's journey is different. We emphasize the quality of technique and character over speed of promotion."
  },
  {
    question: "Is sparring mandatory?",
    answer: "Light contact sparring is introduced gradually as students advance. It is conducted with full protective gear and strict supervision. Safety is our number one priority. For beginners, there is no sparring."
  }
];

export default function FAQ() {
  return (
    <div className="min-h-screen py-24 bg-background">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="font-display text-5xl mb-6">COMMON QUESTIONS</h1>
          <p className="text-xl text-muted-foreground">
            Everything you need to know before stepping onto the mat.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-2xl shadow-lg border border-border p-2"
        >
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, i) => (
              <AccordionItem key={i} value={`item-${i}`} className="border-b border-border/50 last:border-0 px-6">
                <AccordionTrigger className="font-display text-xl text-left py-6 hover:text-primary transition-colors hover:no-underline">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-lg text-muted-foreground pb-6 leading-relaxed">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </div>
  );
}
