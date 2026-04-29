const Hero = () => {
  return (
    <div
      className="h-screen bg-cover bg-center relative flex justify-center items-center"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1554284126-aa88f22d8b74')",
      }}
    >
      <div className="absolute inset-0 bg-black opacity-60"></div>

      <div className="relative text-white text-center">
        <h1 className="text-5xl font-bold">Transform Your Body</h1>
        <p className="mt-4">Start your fitness journey today</p>
        <button className="mt-6 px-6 py-2 bg-red-500 rounded cursor-pointer">Join Now</button>
      </div>
    </div>
  );
};

export default Hero;
