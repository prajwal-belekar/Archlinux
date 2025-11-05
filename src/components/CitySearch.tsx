import { useState } from "react";
import { Search, MapPin } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { City } from "@/data/cities";

interface CitySearchProps {
  cities: City[];
  onCitySelect: (city: City) => void;
}

const CitySearch = ({ cities, onCitySelect }: CitySearchProps) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [isOpen, setIsOpen] = useState(false);

  const filteredCities = searchQuery.trim()
    ? cities.filter(
        (city) =>
          city.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          city.country.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : [];

  const handleCityClick = (city: City) => {
    onCitySelect(city);
    setSearchQuery("");
    setIsOpen(false);
  };

  return (
    <div className="relative w-full max-w-md">
      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => {
            setSearchQuery(e.target.value);
            setIsOpen(true);
          }}
          onFocus={() => setIsOpen(true)}
          placeholder="Search for any city or town..."
          className="w-full pl-12 pr-4 py-4 glass-panel rounded-2xl glow-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
        />
      </div>

      <AnimatePresence>
        {isOpen && filteredCities.length > 0 && (
          <>
            <div
              className="fixed inset-0 z-20"
              onClick={() => setIsOpen(false)}
            />
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="absolute top-full mt-2 w-full glass-panel rounded-2xl glow-border overflow-hidden z-30 max-h-80 overflow-y-auto"
            >
              {filteredCities.slice(0, 10).map((city, index) => (
                <motion.button
                  key={`${city.name}-${city.country}`}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  onClick={() => handleCityClick(city)}
                  className="w-full px-4 py-3 flex items-center gap-3 hover:bg-primary/20 transition-colors text-left"
                >
                  <MapPin className="w-4 h-4 text-primary flex-shrink-0" />
                  <div>
                    <div className="font-medium text-foreground">{city.name}</div>
                    <div className="text-xs text-muted-foreground">{city.country}</div>
                  </div>
                </motion.button>
              ))}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};

export default CitySearch;
