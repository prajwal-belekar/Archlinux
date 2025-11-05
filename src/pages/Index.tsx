import { useState, Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, PerspectiveCamera } from "@react-three/drei";
import Earth3D from "@/components/Earth3D";
import WeatherDashboard from "@/components/WeatherDashboard";
import CitySearch from "@/components/CitySearch";
import { cities, City } from "@/data/cities";
import { motion } from "framer-motion";
import { Globe, Info } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";

const Index = () => {
  const [selectedCity, setSelectedCity] = useState<City | null>(null);
  const [weatherData, setWeatherData] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleCityClick = async (city: City) => {
    setSelectedCity(city);
    setIsLoading(true);
    setWeatherData(null);

    try {
      const { data, error } = await supabase.functions.invoke('get-weather', {
        body: {
          city: city.name,
          lat: city.lat,
          lon: city.lon,
        },
      });

      if (error) throw error;

      if (data.error) {
        throw new Error(data.error);
      }

      setWeatherData(data);
      // Update the selected city name/country with reverse-geocoded values
      setSelectedCity((prev) => prev ? { ...prev, name: data.city_name ?? prev.name, country: data.country ?? prev.country } : prev);
    } catch (error) {
      console.error('Error fetching weather:', error);
      toast({
        title: "Error",
        description: error instanceof Error ? error.message : "Failed to fetch weather data",
        variant: "destructive",
      });
      setSelectedCity(null);
    } finally {
      setIsLoading(false);
    }
  };

  const handleClose = () => {
    setSelectedCity(null);
    setWeatherData(null);
  };

  return (
    <div className="relative w-full h-screen overflow-hidden">
      {/* Hero Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="absolute top-0 left-0 right-0 z-10 p-8"
      >
        <div className="flex items-center justify-between max-w-7xl mx-auto">
          <div className="flex items-center gap-3">
            <div className="p-3 glass-panel rounded-2xl glow-border">
              <Globe className="w-8 h-8 text-primary" />
            </div>
            <div>
              <h1 className="text-3xl font-bold glow-text">CloudMate_Prajwal</h1>
              <p className="text-sm text-muted-foreground">Global Weather in 3D</p>
            </div>
          </div>
          
          <div className="glass-panel rounded-2xl p-4 hidden md:block">
            <div className="flex items-center gap-2 text-sm">
              <Info className="w-4 h-4 text-primary" />
              <span className="text-muted-foreground">
                Click any city to view weather
              </span>
            </div>
          </div>
        </div>

        {/* Search Bar */}
        <div className="max-w-7xl mx-auto mt-6">
          <CitySearch cities={cities} onCitySelect={handleCityClick} />
        </div>
      </motion.div>

      {/* 3D Earth Canvas */}
      <Canvas 
        className="absolute inset-0"
        gl={{ 
          antialias: true, 
          alpha: true,
          powerPreference: "high-performance" 
        }}
        dpr={[1, 2]}
      >
        <PerspectiveCamera makeDefault position={[0, 0, 5]} fov={45} />
        <OrbitControls
          enablePan={false}
          enableZoom={true}
          minDistance={2.5}
          maxDistance={10}
          rotateSpeed={0.6}
          zoomSpeed={1}
          enableDamping
          dampingFactor={0.05}
          autoRotate={false}
          autoRotateSpeed={0.5}
        />
        <Suspense fallback={null}>
          <Earth3D cities={cities} onCityClick={handleCityClick} />
        </Suspense>
        <color attach="background" args={['#020817']} />
      </Canvas>

      {/* Weather Dashboard Overlay */}
      {selectedCity && (
        <>
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
            onClick={handleClose}
          />
          <WeatherDashboard
            city={selectedCity}
            weather={weatherData}
            onClose={handleClose}
            isLoading={isLoading}
          />
        </>
      )}

      {/* Instructions - Mobile */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.3 }}
        className="absolute bottom-8 left-0 right-0 z-10 px-4 md:hidden"
      >
        <div className="glass-panel rounded-2xl p-4 max-w-sm mx-auto text-center">
          <Info className="w-5 h-5 text-primary mx-auto mb-2" />
          <p className="text-sm text-muted-foreground">
            Tap any glowing city marker
          </p>
        </div>
      </motion.div>

      {/* Decorative glow effects */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[120px] pointer-events-none animate-pulse-glow" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/20 rounded-full blur-[120px] pointer-events-none animate-pulse-glow" style={{ animationDelay: "1.5s" }} />
    </div>
  );
};

export default Index;
