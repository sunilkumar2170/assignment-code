import { motion } from "framer-motion";

const CircularHowItWorks = () => {
  const steps = [
    {
      number: "01.",
      title: "Pick Your Look",
      description: "Browse endless styles for any occasion.",
      position: "top-0 left-1/2 -translate-x-1/2 -translate-y-1/2",
    },
    {
      number: "02.",
      title: "Delivered in 60 Mins",
      description: "Your outfit arrives, ready to wear.",
      position: "bottom-[15%] right-0 translate-x-[40%]",
    },
    {
      number: "03.",
      title: "Wear & Return",
      description: "Enjoy the moment. We handle the rest.",
      position: "bottom-[15%] left-0 -translate-x-[40%]",
    },
  ];

  return (
    <section id="how-it-works" className="py-20 md:py-28 px-8 bg-slate-50">
      <div className="container mx-auto max-w-5xl">

        {/* Desktop View */}
        <div className="hidden md:block relative w-full max-w-lg mx-auto aspect-square">
          {/* Outer Circle */}
          <div className="absolute inset-0 rounded-full border-2 border-slate-300 shadow-inner"></div>

          {/* Rotating Icon */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 flex items-center justify-center"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="#10b981"
              strokeWidth="1.5"
              className="w-full h-full"
            >
              <path d="M17 12C17 14.7614 14.7614 17 12 17C9.23858 17 7 14.7614 7 12C7 9.23858 9.23858 7 12 7" />
              <path d="M12 7L14 5M12 7L10 5" />
              <path d="M7 12L5 10M7 12L5 14" />
              <path d="M17 12L19 14M17 12L19 10" />
            </svg>
          </motion.div>

          {/* Arrows */}
          <svg className="absolute inset-0 w-full h-full -rotate-30" viewBox="0 0 200 200">
            <defs>
              <marker
                id="arrowhead"
                markerWidth="12"
                markerHeight="12"
                refX="9"
                refY="3"
                orient="auto"
              >
                <polygon points="0 0, 12 3, 0 6" fill="#10b981" />
              </marker>
            </defs>

            <path
              d="M 100 20 A 70 70 0 0 1 160 130"
              fill="none"
              stroke="#10b981"
              strokeWidth="3"
              markerEnd="url(#arrowhead)"
            />
            <path
              d="M 160 135 A 70 70 0 0 1 40 135"
              fill="none"
              stroke="#10b981"
              strokeWidth="3"
              markerEnd="url(#arrowhead)"
            />
            <path
              d="M 35 130 A 70 70 0 0 1 95 20"
              fill="none"
              stroke="#10b981"
              strokeWidth="3"
              markerEnd="url(#arrowhead)"
            />
          </svg>

          {/* Circular Steps */}
          {steps.map((step, index) => (
            <div
              key={index}
              className={`absolute ${step.position} text-center max-w-[220px]`}
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.2,
                  ease: "easeOut",
                }}
                viewport={{ once: true }}
                className="bg-white/90 backdrop-blur-xl p-6 rounded-2xl shadow-lg border border-slate-200/50"
              >
                <div className="text-6xl font-bold text-emerald-600/70 mb-3">
                  {step.number}
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-3">
                  {step.title}
                </h3>
                <p className="text-slate-600 text-lg leading-relaxed">
                  {step.description}
                </p>
              </motion.div>
            </div>
          ))}
        </div>

        {/* Mobile Version */}
        <div className="md:hidden space-y-8">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                delay: index * 0.1,
                ease: "easeOut",
              }}
              viewport={{ once: true }}
              className="text-center space-y-4 p-8 rounded-3xl bg-white/90 backdrop-blur-xl shadow-lg border border-slate-200/50"
            >
              <div className="text-5xl font-bold text-emerald-600/70">
                {step.number}
              </div>
              <h3 className="text-2xl font-bold text-slate-900">{step.title}</h3>
              <p className="text-slate-600 text-lg leading-relaxed">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CircularHowItWorks;
