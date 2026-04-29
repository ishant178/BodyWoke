import { motion } from "framer-motion";
import { FaInstagram, FaFacebook, FaTwitter } from "react-icons/fa";

const trainers = [
  {
    name: "Rahul Sharma",
    role: "Strength Coach",
    img: "https://images.unsplash.com/photo-1605296867304-46d5465a13f1",
  },
  {
    name: "Aman Verma",
    role: "Cardio Expert",
    img: "https://images.unsplash.com/photo-1599058917212-d750089bc07e",
  },
  {
    name: "Priya Singh",
    role: "Yoga Trainer",
    img: "https://images.unsplash.com/photo-1708011108776-45ad9e625269?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8aW5kaWFuJTIwZmVtYWxlJTIwZXhlcmNpc2UlMjBpbiUyMGd5bXxlbnwwfHwwfHx8MA%3D%3D",
  },
];

export default function Trainers() {
  return (
    <section className="bg-gray-950 text-white py-16 px-6">
      <div className="max-w-6xl mx-auto text-center">
        {/* Heading */}
        <h2 className="text-4xl font-bold mb-4">Our Trainers</h2>
        <p className="text-gray-400 mb-12">
          Meet our professional and experienced trainers
        </p>

        {/* Grid */}
        <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-3">
          {trainers.map((trainer, index) => (
            <motion.div
              key={index}
              className="relative group cursor-pointer overflow-hidden rounded-xl"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
            >
              {/* Image */}
              <img
                src={trainer.img}
                alt={trainer.name}
                className="w-full h-[350px] object-cover group-hover:scale-110 transition duration-500"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-black bg-opacity-60 opacity-0 group-hover:opacity-100 transition flex flex-col justify-center items-center">
                <h3 className="text-xl font-semibold">{trainer.name}</h3>
                <p className="text-gray-300 mb-4">{trainer.role}</p>

                {/* Social Icons */}
                <div className="flex gap-4 text-2xl">
                  <FaInstagram className="hover:text-pink-500" />
                  <FaFacebook className="hover:text-blue-500" />
                  <FaTwitter className="hover:text-sky-400" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
