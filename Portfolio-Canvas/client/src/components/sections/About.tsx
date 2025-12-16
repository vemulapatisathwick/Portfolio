import { motion } from "framer-motion";

export default function About() {
  return (
    <section id="about" className="py-24 bg-background relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-6">
              About Me
            </h2>
            <div className="space-y-4 text-muted-foreground text-lg leading-relaxed">
              <p>
                I am a passionate developer looking for opportunities to leverage my skills in Python and machine learning frameworks like TensorFlow.
              </p>
              <p>
                Currently pursuing my B.Tech in Computer Science at Kalasalingam Academy of Research and Education, I have built a strong foundation in AI and Data Science.
              </p>
              <p>
                I am a quick learner with a collaborative spirit, excited to contribute to meaningful projects. My expertise includes building real-time analytics systems, computer vision applications using YOLO and OpenCV, and full-stack integration with Flask.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="aspect-square rounded-2xl overflow-hidden bg-muted relative z-10 border border-white/10">
               {/* Placeholder for personal photo */}
               <div className="absolute inset-0 bg-linear-to-tr from-primary/20 to-purple-500/20" />
               <div className="absolute inset-0 flex items-center justify-center text-muted-foreground/20 font-display text-9xl font-bold">
                 SV
               </div>
            </div>
            {/* Decorative element */}
            <div className="absolute -bottom-6 -right-6 w-full h-full border-2 border-primary/30 rounded-2xl z-0" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
