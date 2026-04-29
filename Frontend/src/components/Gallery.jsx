import { motion } from "framer-motion";

const galleryItems = [
  {
    type: "video",
    src: "https://www.pexels.com/download/video/35878194/",
  },
  {
    type: "image",
    src: "https://images.unsplash.com/photo-1770513649465-2c60c8039806?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8Z3ltJTIwcGhvdG9zJTIwYW5kJTIwdmVkaW9lc3xlbnwwfHwwfHx8MA%3D%3D",
  },
  {
    type: "image",
    src: "https://images.unsplash.com/photo-1550345332-09e3ac987658?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mzl8fGd5bSUyMHBob3RvcyUyMGFuZCUyMHZlZGlvZXN8ZW58MHx8MHx8fDA%3D",
  },
  {
    type: "image",
    src: "https://images.unsplash.com/photo-1546483875-ad9014c88eba?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8ZmVtYWxlJTIwZ3ltJTIwcGhvdG98ZW58MHx8MHx8fDA%3D",
  },
  {
    type: "image",
    src: "https://images.unsplash.com/photo-1543300722-222718fd8509?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8Z3ltJTIwcGhvdG9zJTIwYW5kJTIwdmVkaW9lc3xlbnwwfHwwfHx8MA%3D%3D",
  },
  {
    type: "video",
    src: "https://www.pexels.com/download/video/35585703/",
  },
];

export default function Gallery() {
  return (
    <section className="bg-black text-white py-20 px-6">
      <div className="max-w-6xl mx-auto text-center">
        {/* Heading */}
        <h2 className="text-4xl font-bold mb-4">Our Gallery</h2>
        <p className="text-gray-400 mb-12">
          Explore our gym environment and training sessions
        </p>

        {/* Grid */}
        <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 auto-rows-[250px]">
          {galleryItems.map((item, index) => (
            <motion.div
              key={index}
              className="relative overflow-hidden rounded-xl cursor-pointer group"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              {/* Image */}
              {item.type === "image" ? (
                <img
                  src={item.src}
                  alt="gym"
                  className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                />
              ) : (
                <video
                  src={item.src}
                  className="w-full h-full object-cover"
                  autoPlay
                  loop
                  muted
                />
              )}

              {/* Overlay */}
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition flex items-center justify-center">
                <span className="text-lg font-semibold">View</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
