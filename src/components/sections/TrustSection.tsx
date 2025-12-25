import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import {
  Code2,
  Rocket,
  Shield,
  Zap,
  Sparkles,
  CheckCircle2,
} from "lucide-react";

const TrustSection = () => {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [50, -50]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

  const techStack = [
    "React",
    "TypeScript",
    "Next.js",
    "Tailwind",
    "Node.js",
    "MongoDB",
    "Framer Motion",
    "PostgreSQL",
    "Docker",
    "AWS",
  ];

  const trustPoints = [
    {
      icon: Code2,
      title: "Modern Tech Stack",
      description:
        "Built with cutting-edge tools that make websites fast, secure, and scalable",
      gradient: "from-neon-purple to-neon-pink",
    },
    {
      icon: Rocket,
      title: "Launch in Weeks, Not Months",
      description:
        "Streamlined process means your website goes live faster without cutting corners",
      gradient: "from-neon-pink to-neon-cyan",
    },
    {
      icon: Shield,
      title: "Quality First, Always",
      description:
        "Every line of code tested. Every design detail refined. Zero compromises",
      gradient: "from-neon-cyan to-neon-purple",
    },
    {
      icon: Zap,
      title: "You Know What's Happening",
      description:
        "Clear timelines, live progress updates, and honest communication at every step",
      gradient: "from-neon-purple to-neon-pink",
    },
  ];

  const commitments = [
    "Responsive design that works on every device",
    "SEO-optimized from day one",
    "Performance scores above 90",
    "Free revisions until you're satisfied",
    "Ongoing support after launch",
    "No hidden fees, ever",
  ];

  return (
    <section
      ref={ref}
      className="relative py-24 md:py-32 overflow-hidden"
      style={{
        background:
          "linear-gradient(180deg, hsl(260 100% 2%) 0%, hsl(270 40% 5%) 50%, hsl(260 100% 2%) 100%)",
      }}
    >
      {/* Floating orb effects */}
      <motion.div
        style={{ y }}
        className="absolute inset-0 pointer-events-none"
      >
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] rounded-full bg-neon-purple/10 blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full bg-neon-pink/10 blur-[100px]" />
      </motion.div>

      {/* Grid pattern overlay */}
      <div className="absolute inset-0 opacity-[0.02]">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `linear-gradient(hsl(270 100% 71% / 0.3) 1px, transparent 1px),
                              linear-gradient(90deg, hsl(270 100% 71% / 0.3) 1px, transparent 1px)`,
            backgroundSize: "40px 40px",
          }}
        />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 px-4 py-2 mb-6 rounded-full bg-gradient-to-r from-neon-purple/20 to-neon-pink/20 border border-neon-purple/30"
            >
              <Sparkles className="w-4 h-4 text-neon-purple" />
              <span className="text-sm font-medium text-foreground">
                New Agency, Next-Level Quality
              </span>
            </motion.div>

            <h2 className="text-3xl md:text-5xl lg:text-6xl font-black text-foreground mb-4">
              We're New. Our <span className="text-gradient">Tech Isn't.</span>
            </h2>

            <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto font-serif italic">
              Fresh perspective. Modern tools. Zero BS. Everything your business
              needs to stand out online.
            </p>
          </motion.div>

          {/* Tech Stack Showcase */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <div className="glass rounded-3xl p-8 border border-border/50">
              <p className="text-sm text-muted-foreground text-center mb-6 uppercase tracking-wider">
                Built with industry-leading technologies
              </p>
              <div className="flex flex-wrap justify-center gap-3">
                {techStack.map((tech, index) => (
                  <motion.div
                    key={tech}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.4, delay: index * 0.05 }}
                    viewport={{ once: true }}
                    whileHover={{ scale: 1.05, y: -2 }}
                    className="px-4 py-2 rounded-full bg-secondary/50 border border-neon-purple/20 hover:border-neon-purple/50 transition-all duration-300"
                  >
                    <span className="text-sm font-medium text-foreground">
                      {tech}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Trust Points Grid */}
          <div className="grid md:grid-cols-2 gap-6 mb-16">
            {trustPoints.map((point, index) => (
              <motion.div
                key={point.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -5 }}
                className="group relative glass rounded-2xl p-6 border border-border/50 hover:border-neon-purple/50 transition-all duration-300"
              >
                {/* Gradient glow on hover */}
                <div
                  className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${point.gradient} opacity-0 group-hover:opacity-10 blur-xl transition-opacity duration-300`}
                />

                <div className="relative z-10">
                  <div
                    className={`inline-flex items-center justify-center w-12 h-12 rounded-full bg-gradient-to-br ${point.gradient} mb-4`}
                  >
                    <point.icon className="w-6 h-6 text-foreground" />
                  </div>

                  <h3 className="text-xl font-bold text-foreground mb-2">
                    {point.title}
                  </h3>

                  <p className="text-muted-foreground leading-relaxed">
                    {point.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Commitments Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            viewport={{ once: true }}
            className="glass rounded-3xl p-8 md:p-12 border border-border/50"
          >
            <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-8 text-center">
              What You Can{" "}
              <span className="text-gradient">Actually Expect</span>
            </h3>

            <div className="grid md:grid-cols-2 gap-4">
              {commitments.map((commitment, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.4 + index * 0.05 }}
                  viewport={{ once: true }}
                  className="flex items-start gap-3 group"
                >
                  <div className="flex-shrink-0">
                    <CheckCircle2 className="w-5 h-5 text-neon-purple group-hover:text-neon-pink transition-colors duration-300" />
                  </div>
                  <span className="text-foreground/90 group-hover:text-foreground transition-colors duration-300">
                    {commitment}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Bottom CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <p className="text-muted-foreground mb-6">
              <span className="text-foreground font-semibold">
                Your website. Your vision.
              </span>{" "}
              We bring the technical expertise.
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="group relative px-8 py-4 bg-gradient-to-r from-neon-purple to-neon-pink text-foreground rounded-full font-semibold overflow-hidden"
            >
              <span className="relative z-10 flex items-center gap-2">
                See Our Process
                <Rocket className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </span>
            </motion.button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default TrustSection;
