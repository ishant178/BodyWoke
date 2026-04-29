import { motion } from "framer-motion";

const testimonials = [
  {
    name: "Aman Verma",
    review: "Amazing gym! Lost 8kg in 2 months. Trainers are very supportive.",
    role: "Member",
  },
  {
    name: "Priya Singh",
    review: "Best environment and professional coaching. Highly recommend!",
    role: "Client",
  },
  {
    name: "Rahul Sharma",
    review: "Top-notch equipment and great vibe. Worth every rupee!",
    role: "Fitness Enthusiast",
  },
  {
    name: "Neha Gupta",
    review:
      "Clean space, great trainers and amazing energy. Love coming here daily!",
    role: "Member",
  },
  {
    name: "Rohit Mehta",
    review: "Perfect place to build strength. The plans are very effective.",
    role: "Client",
  },
  {
    name: "Karan Singh",
    review: "Best decision I made. My body transformation is unbelievable.",
    role: "Gym Member",
  },
];

export default function Testimonials() {
  return (
    <section className="bg-gradient-to-b from-black to-gray-900 text-white py-20 px-6">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-4xl font-bold mb-4">What Our Clients Say</h2>
        <p className="text-gray-400 mb-12">
          Real transformations. Real stories.
        </p>

        <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-3">
          {testimonials.map((item, index) => (
            <motion.div
              key={index}
              className="bg-white/10 backdrop-blur-lg border border-white/20 p-6 rounded-2xl text-left cursor-pointer transition-all duration-300"
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              whileHover={{
                scale: 1.06,
                rotateX: 5,
                rotateY: -5,
                boxShadow: "0px 15px 35px rgba(56,189,248,0.6)", // sky blue glow 🔥
              }}
            >
              <p className="text-gray-300 mb-4 leading-relaxed">
                “{item.review}”
              </p>

              <h3 className="font-semibold text-lg">{item.name}</h3>
              <p className="text-sm text-gray-400">{item.role}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
