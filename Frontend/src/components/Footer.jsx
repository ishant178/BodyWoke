import { motion } from "framer-motion";
import { FaInstagram, FaFacebook, FaTwitter, FaYoutube } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-black text-white pt-12 pb-6 px-6 border-t border-gray-800">
      <motion.div
        className="max-w-6xl mx-auto grid gap-10 md:grid-cols-3 text-center md:text-left"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        {/* Logo + About */}
        <div>
        <h1 className="text-2xl font-bold text-white cursor-pointer">
          <span className="text-sky-400">Body</span>Woke
        </h1>
          <p className="text-gray-400 text-sm">
            Transform your body and mind with our professional training
            programs.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="font-semibold mb-3">Quick Links</h3>
          <ul className="space-y-2 text-gray-400">
            <li className="hover:text-sky-400 cursor-pointer">Home</li>
            <li className="hover:text-sky-400 cursor-pointer">Programs</li>
            <li className="hover:text-sky-400 cursor-pointer">Trainers</li>
            <li className="hover:text-sky-400 cursor-pointer">Pricing</li>
          </ul>
        </div>

        {/* Social */}
        <div>
          <h3 className="font-semibold mb-3">Follow Us</h3>
          <div className="flex justify-center md:justify-start gap-4 text-xl">
            <motion.div whileHover={{ scale: 1.2 }}>
              <FaInstagram className="cursor-pointer hover:text-pink-500" />
            </motion.div>

            <motion.div whileHover={{ scale: 1.2 }}>
              <FaFacebook className="cursor-pointer hover:text-blue-500" />
            </motion.div>

            <motion.div whileHover={{ scale: 1.2 }}>
              <FaTwitter className="cursor-pointer hover:text-sky-400" />
            </motion.div>

            <motion.div whileHover={{ scale: 1.2 }}>
              <FaYoutube className="cursor-pointer hover:text-red-500" />
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* Bottom */}
      <div className="text-center text-gray-500 text-sm mt-10 border-t border-gray-800 pt-4">
        © 2026 BodyWoke. All rights reserved.
      </div>
    </footer>
  );
}
