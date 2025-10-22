export function Hero() {
  return (
    <div className="relative bg-gradient-to-r from-blue-600 to-indigo-700 rounded-2xl p-12 overflow-hidden shadow-lg mb-8">
      <div className="relative z-10">
        <h1 className="text-white mb-4">Innovation & Engineering Team</h1>
        <p className="text-blue-50 text-xl max-w-3xl">
          Driving technological excellence and delivering impactful solutions that transform 
          businesses and empower people through innovative engineering and collaborative teamwork.
        </p>
      </div>
      
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-white opacity-5 rounded-full -mr-48 -mt-48"></div>
      <div className="absolute bottom-0 right-0 w-64 h-64 bg-white opacity-5 rounded-full -mr-32 -mb-32"></div>
    </div>
  );
}
