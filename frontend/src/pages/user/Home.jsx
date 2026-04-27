import { useEffect, useState } from "react";
import api from "../../services/api";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Search, ChevronRight, Settings2, ShieldCheck, Clock, Car } from "lucide-react";

export default function Home() {
  const [vehicles, setVehicles] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchVehicles = async () => {
      try {
        const { data } = await api.get("/vehicles");
        setVehicles(data);
      } finally {
        setIsLoading(false);
      }
    };
    fetchVehicles();
  }, []);

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  // Only show top 6 vehicles
  const displayedVehicles = vehicles.slice(0, 6);

  return (
    <div className="flex flex-col gap-12 pb-12">
      {/* Hero Section */}
      <section className="relative overflow-hidden rounded-3xl bg-gray-900 text-white min-h-[500px] flex items-center px-8 sm:px-16 py-20">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&q=80&w=2000"
            alt="Luxury car background"
            className="w-full h-full object-cover brightness-75"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-gray-900/90 via-gray-900/50 to-transparent z-0"></div>
        <div className="relative z-10 max-w-2xl">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl sm:text-6xl font-bold tracking-tight mb-6"
          >
            Premium car rental <br />
            <span className="text-primary-400">made effortless.</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg text-gray-300 mb-8"
          >
            Discover our exclusive fleet of premium vehicles. Book in seconds, drive in style, and experience the journey of a lifetime.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="flex flex-wrap gap-4"
          >
            <a href="#fleet" className="bg-primary-600 hover:bg-primary-500 text-white px-8 py-3.5 rounded-full font-medium transition-all shadow-lg shadow-primary-600/30 flex items-center gap-2">
              Explore Fleet <ChevronRight size={18} />
            </a>
          </motion.div>
        </div>
      </section>

      {/* Features mini-row */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6 px-4">
        {[
          { icon: <Clock className="text-primary-600" size={24} />, title: 'Fast Booking', desc: 'Book your dream car in under 2 minutes.' },
          { icon: <ShieldCheck className="text-primary-600" size={24} />, title: 'Secure & Safe', desc: 'Fully insured vehicles for your peace of mind.' },
          { icon: <Settings2 className="text-primary-600" size={24} />, title: 'Premium Fleet', desc: 'Latest models maintained to perfection.' }
        ].map((feature, idx) => (
          <div key={idx} className="flex items-center gap-4 p-6 bg-surface border border-border rounded-2xl">
            <div className="bg-primary-50 p-3 rounded-xl">{feature.icon}</div>
            <div>
              <h3 className="font-semibold text-gray-900">{feature.title}</h3>
              <p className="text-sm text-text-muted">{feature.desc}</p>
            </div>
          </div>
        ))}
      </section>

      {/* Car Fleet */}
      <section id="fleet" className="pt-8">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900">Featured Fleet</h2>
          <p className="text-text-muted mt-2">Discover our most popular vehicles available for immediate booking.</p>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3, 4, 5, 6].map((sk) => (
              <div key={sk} className="rounded-2xl border border-border h-80 bg-surface shadow-sm animate-pulse flex flex-col">
                <div className="h-48 bg-gray-200 rounded-t-2xl w-full"></div>
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="h-6 bg-gray-200 rounded-full w-2/3 mb-2"></div>
                    <div className="h-4 bg-gray-100 rounded-full w-1/3"></div>
                  </div>
                  <div className="h-4 bg-gray-200 rounded-full w-1/4 self-end"></div>
                </div>
              </div>
            ))}
          </div>
        ) : displayedVehicles.length === 0 ? (
          <div className="bg-surface border border-dashed border-border rounded-3xl p-12 text-center flex flex-col items-center">
            <div className="bg-gray-100 p-4 rounded-full mb-4">
              <Car size={32} className="text-gray-400" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-1">No featured vehicles</h3>
            <p className="text-text-muted">Wait for administrators to add vehicles to the system.</p>
          </div>
        ) : (
          <>
            <motion.div
              variants={container}
              initial="hidden"
              animate="show"
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {displayedVehicles.map((veh) => (
                <motion.div variants={item} key={veh._id}>
                  <Link to={`/vehicle/${veh._id}`} className="group block h-full">
                    <div className="bg-surface rounded-2xl border border-border overflow-hidden hover:shadow-xl hover:shadow-primary-600/5 transition-all duration-300 flex flex-col h-full hover:-translate-y-1">
                      <div className="aspect-[4/3] w-full overflow-hidden relative bg-gray-100">
                        <img
                          src={veh.image}
                          alt={veh.name}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold shadow-sm text-gray-900 uppercase">
                          {veh.brand}
                        </div>
                      </div>

                      <div className="p-6 flex flex-col flex-1">
                        <h2 className="text-xl font-bold text-gray-900 mb-1 group-hover:text-primary-600 transition-colors">{veh.name}</h2>

                        <div className="mt-auto pt-4 flex items-center justify-between border-t border-border">
                          <p className="font-bold text-lg text-gray-900">
                            {veh.pricePerDay} <span className="text-sm text-text-muted font-normal uppercase">MAD / Day</span>
                          </p>
                          <div className="bg-primary-50 text-primary-600 w-8 h-8 rounded-full flex items-center justify-center group-hover:bg-primary-600 group-hover:text-white transition-colors">
                            <ChevronRight size={16} />
                          </div>
                        </div>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </motion.div>

            <div className="flex justify-center mt-12">
              <Link to="/vehicles" className="bg-white border-2 border-primary-600 text-primary-600 hover:bg-primary-50 hover:text-primary-700 font-semibold px-8 py-3.5 rounded-xl transition-colors shadow-sm flex items-center gap-2">
                View Entire Fleet <ChevronRight size={18} />
              </Link>
            </div>
          </>
        )}
      </section>
    </div>
  );
}
