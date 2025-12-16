import { motion } from "framer-motion";
import { education } from "@/lib/data";
import { Card, CardContent } from "@/components/ui/card";
import { GraduationCap } from "lucide-react";

export default function Education() {
  return (
    <section id="education" className="py-24 bg-background relative overflow-hidden">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">Education</h2>
          <p className="text-muted-foreground max-w-2xl">
            My academic background and qualifications.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {education.map((edu, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="h-full bg-muted/20 border-white/5 hover:border-primary/50 transition-colors relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                  <GraduationCap className="w-24 h-24" />
                </div>
                <CardContent className="p-8 flex flex-col h-full relative z-10">
                  <div className="mb-6 p-3 rounded-xl bg-primary/10 text-primary w-fit">
                    <GraduationCap className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-bold font-display mb-2">{edu.school}</h3>
                  <p className="text-primary font-medium mb-4">{edu.degree}</p>
                  
                  <div className="mt-auto space-y-2 text-sm text-muted-foreground">
                    <p className="font-mono">{edu.period}</p>
                    <p className="font-bold text-foreground">{edu.score}</p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
