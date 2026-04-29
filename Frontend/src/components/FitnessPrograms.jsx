import { motion } from "framer-motion";

const programs = [
  {
    title: "Personal Training",
    desc: "1-on-1 expert coaching for best results.",
    icon: "💪",
  },
  {
    title: "Fat Loss",
    desc: "Burn calories with structured plans.",
    icon: "🔥",
  },
  {
    title: "Muscle Gain",
    desc: "Build strength and muscle effectively.",
    icon: "🏋️",
  },
  {
    title: "Nutrition Plan",
    desc: "Custom diet for your body goals.",
    icon: "🥗",
  },
  {
    title: "Cardio Training",
    desc: "Boost stamina and endurance.",
    icon: "🏃",
  },
  {
    title: "Yoga & Flexibility",
    desc: "Improve flexibility and recovery.",
    icon: "🧘",
  },
];

export default function FitnessPrograms() {
  return (
    <section className="bg-black text-white py-16 px-6">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-4xl font-bold mb-4">Our Programs</h2>
        <p className="text-gray-400 mb-12">
          Choose the best program to achieve your fitness goals
        </p>

        <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-3">
          {programs.map((item, index) => (
            <motion.div
              key={index}
              className="bg-gray-900 p-6 rounded-xl cursor-pointer transition-all duration-300"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{
                scale: 1.05,
                boxShadow: "0px 0px 25px rgba(255,0,0,0.6)",
              }}
            >
              <div className="text-4xl mb-4">{item.icon}</div>

              <h3 className="text-xl font-semibold mb-2">{item.title}</h3>

              <p className="text-gray-400 text-sm">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
