import { motion, AnimatePresence } from "framer-motion";
import { X, Cloud, Wind, Droplets, Eye, Gauge } from "lucide-react";
import { City } from "@/data/cities";

interface WeatherData {
  temp: number;
  feels_like: number;
  humidity: number;
  wind_speed: number;
  pressure: number;
  visibility: number;
  description: string;
  icon: string;
}

interface WeatherDashboardProps {
  city: City | null;
  weather: WeatherData | null;
  onClose: () => void;
  isLoading?: boolean;
}

const WeatherDashboard = ({ city, weather, onClose, isLoading }: WeatherDashboardProps) => {
  if (!city) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className="fixed inset-0 z-50 grid place-items-center"
      >
        <div className="glass-panel w-full max-w-sm mx-4 rounded-2xl p-6 glow-border animate-slide-up shadow-xl ring-1 ring-white/10 backdrop-blur-md bg-white/5">
          {/* Header */}
          <div className="flex justify-between items-start mb-6">
            <div>
              <h2 className="text-3xl font-bold glow-text">{city.name}</h2>
              <p className="text-muted-foreground text-sm mt-1">{city.country}</p>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-primary/20 rounded-full transition-colors"
              aria-label="Close weather details"
              title="Close"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>

          {weather ? (
            <>
              {/* Main temperature */}
              <div className="text-center mb-6">
                <div className="text-6xl md:text-7xl font-bold glow-text mb-2">
                  {Math.round(weather.temp)}°
                </div>
                <div className="flex items-center justify-center gap-2 text-lg capitalize">
                  <Cloud className="w-5 h-5 text-primary" />
                  {weather.description}
                </div>
                <div className="text-sm text-muted-foreground mt-2">
                  Feels like {Math.round(weather.feels_like)}°
                </div>
              </div>

              {/* Weather details grid */}
              <div className="grid grid-cols-2 gap-4">
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 }}
                  className="glass-panel rounded-2xl p-4"
                >
                  <div className="flex items-center gap-3">
                    <Wind className="w-8 h-8 text-primary" />
                    <div>
                      <div className="text-2xl font-semibold">{weather.wind_speed}</div>
                      <div className="text-xs text-muted-foreground">m/s Wind</div>
                    </div>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.15 }}
                  className="glass-panel rounded-2xl p-4"
                >
                  <div className="flex items-center gap-3">
                    <Droplets className="w-8 h-8 text-primary" />
                    <div>
                      <div className="text-2xl font-semibold">{weather.humidity}%</div>
                      <div className="text-xs text-muted-foreground">Humidity</div>
                    </div>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 }}
                  className="glass-panel rounded-2xl p-4"
                >
                  <div className="flex items-center gap-3">
                    <Gauge className="w-8 h-8 text-primary" />
                    <div>
                      <div className="text-2xl font-semibold">{weather.pressure}</div>
                      <div className="text-xs text-muted-foreground">hPa</div>
                    </div>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.25 }}
                  className="glass-panel rounded-2xl p-4"
                >
                  <div className="flex items-center gap-3">
                    <Eye className="w-8 h-8 text-primary" />
                    <div>
                      <div className="text-2xl font-semibold">{(weather.visibility / 1000).toFixed(1)}</div>
                      <div className="text-xs text-muted-foreground">km Visibility</div>
                    </div>
                  </div>
                </motion.div>
              </div>
            </>
          ) : isLoading ? (
            <div className="text-center py-8">
              <div className="animate-pulse-glow inline-block">
                <Cloud className="w-16 h-16 text-primary mx-auto mb-4" />
              </div>
              <p className="text-muted-foreground">Loading weather data...</p>
            </div>
          ) : null}
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

export default WeatherDashboard;
