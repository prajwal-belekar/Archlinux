import { useRef, useMemo, useState } from "react";
import { useFrame, useLoader } from "@react-three/fiber";
import { Sphere, Stars } from "@react-three/drei";
import * as THREE from "three";
import { City } from "@/data/cities";

interface Earth3DProps {
  cities: City[];
  onCityClick: (city: City) => void;
}

const Earth3D = ({ cities, onCityClick }: Earth3DProps) => {
  const earthRef = useRef<THREE.Mesh>(null);
  const atmosphereRef = useRef<THREE.Mesh>(null);
  const cloudsRef = useRef<THREE.Mesh>(null);
  const [autoRotate, setAutoRotate] = useState(true);

  // Load realistic Earth textures
  const earthTexture = useLoader(THREE.TextureLoader, '/textures/earth-day.jpg');
  const earthNightTexture = useLoader(THREE.TextureLoader, '/textures/earth-night.jpg');
  const earthTopologyTexture = useLoader(THREE.TextureLoader, '/textures/earth-topology.png');

  // Convert 3D position to lat/lon
  const vector3ToLatLon = (position: THREE.Vector3) => {
    const normalized = position.clone().normalize();
    const lat = 90 - (Math.acos(normalized.y) * 180) / Math.PI;
    const lon = ((Math.atan2(normalized.x, normalized.z) * 180) / Math.PI + 180) % 360 - 180;
    return { lat, lon };
  };

  // Handle Earth click
  const handleEarthClick = (event: any) => {
    if (event.point) {
      const { lat, lon } = vector3ToLatLon(event.point);
      // Create a temporary city object with the clicked coordinates
      const clickedLocation: City = {
        name: `Location`,
        country: `${lat.toFixed(2)}°, ${lon.toFixed(2)}°`,
        lat,
        lon,
      };
      onCityClick(clickedLocation);
    }
  };

  // Enhanced auto-rotation with smooth deceleration
  useFrame((state) => {
    if (earthRef.current && autoRotate) {
      earthRef.current.rotation.y += 0.0008;
    }
    if (cloudsRef.current) {
      cloudsRef.current.rotation.y += 0.0004;
      cloudsRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.1) * 0.02;
    }
    if (atmosphereRef.current) {
      atmosphereRef.current.rotation.y += 0.0002;
    }
  });

  // Convert lat/lon to 3D sphere coordinates
  const latLonToVector3 = (lat: number, lon: number, radius: number) => {
    const phi = (90 - lat) * (Math.PI / 180);
    const theta = (lon + 180) * (Math.PI / 180);

    const x = -(radius * Math.sin(phi) * Math.cos(theta));
    const z = radius * Math.sin(phi) * Math.sin(theta);
    const y = radius * Math.cos(phi);

    return new THREE.Vector3(x, y, z);
  };

  // City markers with enhanced visuals
  const cityMarkers = useMemo(() => {
    return cities.map((city) => {
      const position = latLonToVector3(city.lat, city.lon, 2.08);
      return { city, position };
    });
  }, [cities]);

  return (
    <group>
      {/* Starfield background */}
      <Stars 
        radius={300} 
        depth={50} 
        count={5000} 
        factor={4} 
        saturation={0} 
        fade 
        speed={0.5}
      />

      {/* Main Earth sphere with realistic textures */}
      <Sphere 
        ref={earthRef} 
        args={[2, 128, 128]} 
        onPointerDown={() => setAutoRotate(false)}
        onClick={handleEarthClick}
        onPointerEnter={() => {
          document.body.style.cursor = 'pointer';
        }}
        onPointerLeave={() => {
          document.body.style.cursor = 'default';
        }}
      >
        <meshStandardMaterial
          map={earthTexture}
          bumpMap={earthTopologyTexture}
          bumpScale={0.05}
          roughness={0.9}
          metalness={0.1}
          emissive={new THREE.Color(0x112244)}
          emissiveIntensity={0.1}
        />
      </Sphere>

      {/* Cloud layer */}
      <Sphere 
        ref={cloudsRef} 
        args={[2.02, 64, 64]}
        onClick={handleEarthClick}
      >
        <meshStandardMaterial
          alphaMap={earthTopologyTexture}
          transparent
          opacity={0.2}
          depthWrite={false}
          color="#ffffff"
          roughness={1}
        />
      </Sphere>

      {/* Multi-layered atmospheric glow */}
      <Sphere ref={atmosphereRef} args={[2.15, 64, 64]}>
        <meshBasicMaterial
          color="#4dd4ff"
          transparent
          opacity={0.25}
          side={THREE.BackSide}
          blending={THREE.AdditiveBlending}
        />
      </Sphere>

      {/* Outer atmosphere glow */}
      <Sphere args={[2.3, 64, 64]}>
        <meshBasicMaterial
          color="#4dd4ff"
          transparent
          opacity={0.08}
          side={THREE.BackSide}
          blending={THREE.AdditiveBlending}
        />
      </Sphere>

      {/* City markers - simple dots without glow */}
      {cityMarkers.map(({ city, position }) => (
        <mesh
          key={`${city.name}-${city.country}`}
          position={position}
          onClick={(e) => {
            e.stopPropagation();
            onCityClick(city);
          }}
          onPointerEnter={(e) => {
            e.stopPropagation();
            document.body.style.cursor = 'pointer';
          }}
          onPointerLeave={() => {
            document.body.style.cursor = 'default';
          }}
        >
          <sphereGeometry args={[0.015, 8, 8]} />
          <meshBasicMaterial color="#ff4444" />
        </mesh>
      ))}

      {/* Enhanced lighting setup */}
      <ambientLight intensity={0.4} />
      <directionalLight 
        position={[5, 3, 5]} 
        intensity={1.5} 
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
      />
      <directionalLight 
        position={[-5, -3, -5]} 
        intensity={0.3} 
        color="#4dd4ff" 
      />
      <pointLight position={[0, 0, 0]} intensity={0.5} color="#ffffff" />
    </group>
  );
};

export default Earth3D;
