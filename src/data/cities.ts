export interface City {
  name: string;
  country: string;
  lat: number;
  lon: number;
}

export const cities: City[] = [
  // Maharashtra
  { name: "Mumbai", country: "India", lat: 19.0760, lon: 72.8777 },
  { name: "Pune", country: "India", lat: 18.5204, lon: 73.8567 },
  { name: "Nagpur", country: "India", lat: 21.1458, lon: 79.0882 },
  { name: "Nashik", country: "India", lat: 19.9975, lon: 73.7898 },
  { name: "Aurangabad", country: "India", lat: 19.8762, lon: 75.3433 },
  { name: "Solapur", country: "India", lat: 17.6599, lon: 75.9064 },
  { name: "Kolhapur", country: "India", lat: 16.7050, lon: 74.2433 },
  { name: "Amravati", country: "India", lat: 20.9333, lon: 77.7500 },
  { name: "Nanded", country: "India", lat: 19.1383, lon: 77.3210 },
  { name: "Akola", country: "India", lat: 20.7002, lon: 77.0082 },
  
  // Delhi NCR
  { name: "Delhi", country: "India", lat: 28.7041, lon: 77.1025 },
  { name: "Noida", country: "India", lat: 28.5355, lon: 77.3910 },
  { name: "Gurgaon", country: "India", lat: 28.4595, lon: 77.0266 },
  { name: "Faridabad", country: "India", lat: 28.4089, lon: 77.3178 },
  { name: "Ghaziabad", country: "India", lat: 28.6692, lon: 77.4538 },
  
  // Karnataka
  { name: "Bangalore", country: "India", lat: 12.9716, lon: 77.5946 },
  { name: "Mysore", country: "India", lat: 12.2958, lon: 76.6394 },
  { name: "Hubli", country: "India", lat: 15.3647, lon: 75.1240 },
  { name: "Mangalore", country: "India", lat: 12.9141, lon: 74.8560 },
  { name: "Belgaum", country: "India", lat: 15.8497, lon: 74.4977 },
  { name: "Gulbarga", country: "India", lat: 17.3297, lon: 76.8343 },
  
  // Tamil Nadu
  { name: "Chennai", country: "India", lat: 13.0827, lon: 80.2707 },
  { name: "Coimbatore", country: "India", lat: 11.0168, lon: 76.9558 },
  { name: "Madurai", country: "India", lat: 9.9252, lon: 78.1198 },
  { name: "Tiruchirappalli", country: "India", lat: 10.7905, lon: 78.7047 },
  { name: "Salem", country: "India", lat: 11.6643, lon: 78.1460 },
  { name: "Tirunelveli", country: "India", lat: 8.7139, lon: 77.7567 },
  { name: "Vellore", country: "India", lat: 12.9165, lon: 79.1325 },
  
  // West Bengal
  { name: "Kolkata", country: "India", lat: 22.5726, lon: 88.3639 },
  { name: "Howrah", country: "India", lat: 22.5958, lon: 88.2636 },
  { name: "Durgapur", country: "India", lat: 23.5204, lon: 87.3119 },
  { name: "Asansol", country: "India", lat: 23.6739, lon: 86.9524 },
  { name: "Siliguri", country: "India", lat: 26.7271, lon: 88.3953 },
  
  // Telangana
  { name: "Hyderabad", country: "India", lat: 17.3850, lon: 78.4867 },
  { name: "Warangal", country: "India", lat: 17.9689, lon: 79.5941 },
  { name: "Nizamabad", country: "India", lat: 18.6725, lon: 78.0941 },
  
  // Gujarat
  { name: "Ahmedabad", country: "India", lat: 23.0225, lon: 72.5714 },
  { name: "Surat", country: "India", lat: 21.1702, lon: 72.8311 },
  { name: "Vadodara", country: "India", lat: 22.3072, lon: 73.1812 },
  { name: "Rajkot", country: "India", lat: 22.3039, lon: 70.8022 },
  { name: "Bhavnagar", country: "India", lat: 21.7645, lon: 72.1519 },
  { name: "Jamnagar", country: "India", lat: 22.4707, lon: 70.0577 },
  
  // Rajasthan
  { name: "Jaipur", country: "India", lat: 26.9124, lon: 75.7873 },
  { name: "Jodhpur", country: "India", lat: 26.2389, lon: 73.0243 },
  { name: "Udaipur", country: "India", lat: 24.5854, lon: 73.7125 },
  { name: "Kota", country: "India", lat: 25.2138, lon: 75.8648 },
  { name: "Ajmer", country: "India", lat: 26.4499, lon: 74.6399 },
  { name: "Bikaner", country: "India", lat: 28.0229, lon: 73.3119 },
  
  // Uttar Pradesh
  { name: "Lucknow", country: "India", lat: 26.8467, lon: 80.9462 },
  { name: "Kanpur", country: "India", lat: 26.4499, lon: 80.3319 },
  { name: "Agra", country: "India", lat: 27.1767, lon: 78.0081 },
  { name: "Varanasi", country: "India", lat: 25.3176, lon: 82.9739 },
  { name: "Meerut", country: "India", lat: 28.9845, lon: 77.7064 },
  { name: "Allahabad", country: "India", lat: 25.4358, lon: 81.8463 },
  { name: "Bareilly", country: "India", lat: 28.3670, lon: 79.4304 },
  { name: "Aligarh", country: "India", lat: 27.8974, lon: 78.0880 },
  { name: "Moradabad", country: "India", lat: 28.8389, lon: 78.7378 },
  { name: "Saharanpur", country: "India", lat: 29.9680, lon: 77.5460 },
  
  // Madhya Pradesh
  { name: "Indore", country: "India", lat: 22.7196, lon: 75.8577 },
  { name: "Bhopal", country: "India", lat: 23.2599, lon: 77.4126 },
  { name: "Jabalpur", country: "India", lat: 23.1815, lon: 79.9864 },
  { name: "Gwalior", country: "India", lat: 26.2183, lon: 78.1828 },
  { name: "Ujjain", country: "India", lat: 23.1765, lon: 75.7885 },
  
  // Kerala
  { name: "Kochi", country: "India", lat: 9.9312, lon: 76.2673 },
  { name: "Thiruvananthapuram", country: "India", lat: 8.5241, lon: 76.9366 },
  { name: "Kozhikode", country: "India", lat: 11.2588, lon: 75.7804 },
  { name: "Thrissur", country: "India", lat: 10.5276, lon: 76.2144 },
  { name: "Kollam", country: "India", lat: 8.8932, lon: 76.6141 },
  
  // Punjab
  { name: "Ludhiana", country: "India", lat: 30.9010, lon: 75.8573 },
  { name: "Amritsar", country: "India", lat: 31.6340, lon: 74.8723 },
  { name: "Jalandhar", country: "India", lat: 31.3260, lon: 75.5762 },
  { name: "Patiala", country: "India", lat: 30.3398, lon: 76.3869 },
  
  // Haryana
  { name: "Chandigarh", country: "India", lat: 30.7333, lon: 76.7794 },
  { name: "Ambala", country: "India", lat: 30.3782, lon: 76.7767 },
  { name: "Panipat", country: "India", lat: 29.3909, lon: 76.9635 },
  { name: "Karnal", country: "India", lat: 29.6857, lon: 76.9905 },
  
  // Bihar
  { name: "Patna", country: "India", lat: 25.5941, lon: 85.1376 },
  { name: "Gaya", country: "India", lat: 24.7955, lon: 84.9994 },
  { name: "Bhagalpur", country: "India", lat: 25.2425, lon: 86.9842 },
  { name: "Muzaffarpur", country: "India", lat: 26.1209, lon: 85.3647 },
  
  // Odisha
  { name: "Bhubaneswar", country: "India", lat: 20.2961, lon: 85.8245 },
  { name: "Cuttack", country: "India", lat: 20.4625, lon: 85.8828 },
  { name: "Rourkela", country: "India", lat: 22.2604, lon: 84.8536 },
  
  // Assam
  { name: "Guwahati", country: "India", lat: 26.1445, lon: 91.7362 },
  { name: "Dibrugarh", country: "India", lat: 27.4728, lon: 94.9120 },
  
  // Jharkhand
  { name: "Ranchi", country: "India", lat: 23.3441, lon: 85.3096 },
  { name: "Jamshedpur", country: "India", lat: 22.8046, lon: 86.2029 },
  { name: "Dhanbad", country: "India", lat: 23.7957, lon: 86.4304 },
  
  // Uttarakhand
  { name: "Dehradun", country: "India", lat: 30.3165, lon: 78.0322 },
  { name: "Haridwar", country: "India", lat: 29.9457, lon: 78.1642 },
  { name: "Nainital", country: "India", lat: 29.3803, lon: 79.4636 },
  
  // Himachal Pradesh
  { name: "Shimla", country: "India", lat: 31.1048, lon: 77.1734 },
  { name: "Manali", country: "India", lat: 32.2396, lon: 77.1887 },
  { name: "Dharamshala", country: "India", lat: 32.2190, lon: 76.3234 },
  
  // Jammu & Kashmir
  { name: "Srinagar", country: "India", lat: 34.0837, lon: 74.7973 },
  { name: "Jammu", country: "India", lat: 32.7266, lon: 74.8570 },
  
  // Goa
  { name: "Goa", country: "India", lat: 15.2993, lon: 74.1240 },
  { name: "Panaji", country: "India", lat: 15.4909, lon: 73.8278 },
  
  // Chhattisgarh
  { name: "Raipur", country: "India", lat: 21.2514, lon: 81.6296 },
  { name: "Bhilai", country: "India", lat: 21.2090, lon: 81.3801 },
  
  // Andhra Pradesh
  { name: "Visakhapatnam", country: "India", lat: 17.6869, lon: 83.2185 },
  { name: "Vijayawada", country: "India", lat: 16.5062, lon: 80.6480 },
  { name: "Guntur", country: "India", lat: 16.3067, lon: 80.4365 },
  { name: "Tirupati", country: "India", lat: 13.6288, lon: 79.4192 },
  
  // Puducherry
  { name: "Puducherry", country: "India", lat: 11.9416, lon: 79.8083 },
  
  // Tripura
  { name: "Agartala", country: "India", lat: 23.8315, lon: 91.2868 },
  
  // Meghalaya
  { name: "Shillong", country: "India", lat: 25.5788, lon: 91.8933 },
  
  // Manipur
  { name: "Imphal", country: "India", lat: 24.8170, lon: 93.9368 },
  
  // Mizoram
  { name: "Aizawl", country: "India", lat: 23.7271, lon: 92.7176 },
  
  // Nagaland
  { name: "Kohima", country: "India", lat: 25.6747, lon: 94.1086 },
  
  // Sikkim
  { name: "Gangtok", country: "India", lat: 27.3389, lon: 88.6065 },
  
  // Arunachal Pradesh
  { name: "Itanagar", country: "India", lat: 27.0844, lon: 93.6053 },
  
  // USA
  { name: "New York", country: "USA", lat: 40.7128, lon: -74.0060 },
  { name: "Los Angeles", country: "USA", lat: 34.0522, lon: -118.2437 },
  { name: "Chicago", country: "USA", lat: 41.8781, lon: -87.6298 },
  { name: "Houston", country: "USA", lat: 29.7604, lon: -95.3698 },
  { name: "Miami", country: "USA", lat: 25.7617, lon: -80.1918 },
  { name: "San Francisco", country: "USA", lat: 37.7749, lon: -122.4194 },
  { name: "Seattle", country: "USA", lat: 47.6062, lon: -122.3321 },
  { name: "Boston", country: "USA", lat: 42.3601, lon: -71.0589 },
  { name: "Las Vegas", country: "USA", lat: 36.1699, lon: -115.1398 },
  { name: "Washington DC", country: "USA", lat: 38.9072, lon: -77.0369 },
  
  // UK
  { name: "London", country: "UK", lat: 51.5074, lon: -0.1278 },
  { name: "Manchester", country: "UK", lat: 53.4808, lon: -2.2426 },
  { name: "Birmingham", country: "UK", lat: 52.4862, lon: -1.8904 },
  { name: "Edinburgh", country: "UK", lat: 55.9533, lon: -3.1883 },
  { name: "Liverpool", country: "UK", lat: 53.4084, lon: -2.9916 },
  
  // Japan
  { name: "Tokyo", country: "Japan", lat: 35.6762, lon: 139.6503 },
  { name: "Osaka", country: "Japan", lat: 34.6937, lon: 135.5023 },
  { name: "Kyoto", country: "Japan", lat: 35.0116, lon: 135.7681 },
  { name: "Yokohama", country: "Japan", lat: 35.4437, lon: 139.6380 },
  { name: "Nagoya", country: "Japan", lat: 35.1815, lon: 136.9066 },
  
  // China
  { name: "Beijing", country: "China", lat: 39.9042, lon: 116.4074 },
  { name: "Shanghai", country: "China", lat: 31.2304, lon: 121.4737 },
  { name: "Guangzhou", country: "China", lat: 23.1291, lon: 113.2644 },
  { name: "Shenzhen", country: "China", lat: 22.5431, lon: 114.0579 },
  { name: "Chengdu", country: "China", lat: 30.5728, lon: 104.0668 },
  { name: "Xi'an", country: "China", lat: 34.2658, lon: 108.9541 },
  
  // France
  { name: "Paris", country: "France", lat: 48.8566, lon: 2.3522 },
  { name: "Marseille", country: "France", lat: 43.2965, lon: 5.3698 },
  { name: "Lyon", country: "France", lat: 45.7640, lon: 4.8357 },
  { name: "Nice", country: "France", lat: 43.7102, lon: 7.2620 },
  
  // Germany
  { name: "Berlin", country: "Germany", lat: 52.5200, lon: 13.4050 },
  { name: "Munich", country: "Germany", lat: 48.1351, lon: 11.5820 },
  { name: "Hamburg", country: "Germany", lat: 53.5511, lon: 9.9937 },
  { name: "Frankfurt", country: "Germany", lat: 50.1109, lon: 8.6821 },
  
  // UAE
  { name: "Dubai", country: "UAE", lat: 25.2048, lon: 55.2708 },
  { name: "Abu Dhabi", country: "UAE", lat: 24.4539, lon: 54.3773 },
  
  // Singapore
  { name: "Singapore", country: "Singapore", lat: 1.3521, lon: 103.8198 },
  
  // Australia
  { name: "Sydney", country: "Australia", lat: -33.8688, lon: 151.2093 },
  { name: "Melbourne", country: "Australia", lat: -37.8136, lon: 144.9631 },
  { name: "Brisbane", country: "Australia", lat: -27.4698, lon: 153.0251 },
  { name: "Perth", country: "Australia", lat: -31.9505, lon: 115.8605 },
  
  // Canada
  { name: "Toronto", country: "Canada", lat: 43.6532, lon: -79.3832 },
  { name: "Vancouver", country: "Canada", lat: 49.2827, lon: -123.1207 },
  { name: "Montreal", country: "Canada", lat: 45.5017, lon: -73.5673 },
  { name: "Calgary", country: "Canada", lat: 51.0447, lon: -114.0719 },
  
  // Hong Kong
  { name: "Hong Kong", country: "Hong Kong", lat: 22.3193, lon: 114.1694 },
  
  // South Korea
  { name: "Seoul", country: "South Korea", lat: 37.5665, lon: 126.9780 },
  { name: "Busan", country: "South Korea", lat: 35.1796, lon: 129.0756 },
  
  // Thailand
  { name: "Bangkok", country: "Thailand", lat: 13.7563, lon: 100.5018 },
  { name: "Phuket", country: "Thailand", lat: 7.8804, lon: 98.3923 },
  
  // Malaysia
  { name: "Kuala Lumpur", country: "Malaysia", lat: 3.1390, lon: 101.6869 },
  
  // Indonesia
  { name: "Jakarta", country: "Indonesia", lat: -6.2088, lon: 106.8456 },
  { name: "Bali", country: "Indonesia", lat: -8.3405, lon: 115.0920 },
  
  // Vietnam
  { name: "Hanoi", country: "Vietnam", lat: 21.0285, lon: 105.8542 },
  { name: "Ho Chi Minh City", country: "Vietnam", lat: 10.8231, lon: 106.6297 },
  
  // Philippines
  { name: "Manila", country: "Philippines", lat: 14.5995, lon: 120.9842 },
  
  // Pakistan
  { name: "Karachi", country: "Pakistan", lat: 24.8607, lon: 67.0011 },
  { name: "Lahore", country: "Pakistan", lat: 31.5497, lon: 74.3436 },
  { name: "Islamabad", country: "Pakistan", lat: 33.6844, lon: 73.0479 },
  
  // Bangladesh
  { name: "Dhaka", country: "Bangladesh", lat: 23.8103, lon: 90.4125 },
  
  // Sri Lanka
  { name: "Colombo", country: "Sri Lanka", lat: 6.9271, lon: 79.8612 },
  
  // Nepal
  { name: "Kathmandu", country: "Nepal", lat: 27.7172, lon: 85.3240 },
  
  // Russia
  { name: "Moscow", country: "Russia", lat: 55.7558, lon: 37.6173 },
  { name: "Saint Petersburg", country: "Russia", lat: 59.9343, lon: 30.3351 },
  
  // Brazil
  { name: "São Paulo", country: "Brazil", lat: -23.5505, lon: -46.6333 },
  { name: "Rio de Janeiro", country: "Brazil", lat: -22.9068, lon: -43.1729 },
  
  // Mexico
  { name: "Mexico City", country: "Mexico", lat: 19.4326, lon: -99.1332 },
  
  // South Africa
  { name: "Cape Town", country: "South Africa", lat: -33.9249, lon: 18.4241 },
  { name: "Johannesburg", country: "South Africa", lat: -26.2041, lon: 28.0473 },
  
  // Egypt
  { name: "Cairo", country: "Egypt", lat: 30.0444, lon: 31.2357 },
  
  // Turkey
  { name: "Istanbul", country: "Turkey", lat: 41.0082, lon: 28.9784 },
  
  // Italy
  { name: "Rome", country: "Italy", lat: 41.9028, lon: 12.4964 },
  { name: "Milan", country: "Italy", lat: 45.4642, lon: 9.1900 },
  
  // Spain
  { name: "Madrid", country: "Spain", lat: 40.4168, lon: -3.7038 },
  { name: "Barcelona", country: "Spain", lat: 41.3851, lon: 2.1734 },
  
  // Netherlands
  { name: "Amsterdam", country: "Netherlands", lat: 52.3676, lon: 4.9041 },
  
  // Switzerland
  { name: "Zurich", country: "Switzerland", lat: 47.3769, lon: 8.5417 },
];
