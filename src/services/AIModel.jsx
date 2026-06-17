const indiaTripPlans = {
  goa: {
    tripDetails: {
      location: "Goa",
      duration: "3 Days",
      budget: "Medium",
      travelers: "Couple / Friends / Family",
    },
    hotelOptions: [
      {
        hotelName: "Casa Beach Resort",
        hotelAddress: "Calangute, North Goa",
        price: "₹2500 - ₹4000 per night",
        hotelImageUrl: "https://images.unsplash.com/photo-1566073771259-6a8506099945",
        geoCoordinates: { latitude: 15.5439, longitude: 73.7553 },
        rating: 4.2,
        description: "Beachside stay near Calangute with easy access to cafes, markets, and nightlife.",
      },
      {
        hotelName: "Palm Grove Stay",
        hotelAddress: "Baga, Goa",
        price: "₹3000 - ₹5000 per night",
        hotelImageUrl: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b",
        geoCoordinates: { latitude: 15.5553, longitude: 73.7517 },
        rating: 4.1,
        description: "Budget-friendly stay close to Baga Beach, cafes, and nightlife.",
      },
    ],
    itinerary: {
      day1: {
        theme: "North Goa Beaches and Nightlife",
        places: [
          {
            placeName: "Calangute Beach",
            placeDetails: "One of Goa's most famous beaches, good for water sports and evening walks.",
            placeImageUrl: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
            geoCoordinates: { latitude: 15.5439, longitude: 73.7553 },
            ticketPricing: "Free",
            bestTimeToVisit: "Morning or Evening",
            timeToTravel: "20-30 minutes from most North Goa stays",
            timeToSpend: "2 hours",
            visitTime: "08:00 AM to 10:00 AM",
          },
          {
            placeName: "Baga Beach",
            placeDetails: "Popular beach known for cafes, nightlife, and water activities.",
            placeImageUrl: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2",
            geoCoordinates: { latitude: 15.5553, longitude: 73.7517 },
            ticketPricing: "Free",
            bestTimeToVisit: "Evening",
            timeToTravel: "10 minutes from Calangute",
            timeToSpend: "2-3 hours",
            visitTime: "05:00 PM to 08:00 PM",
          },
        ],
      },
      day2: {
        theme: "Forts and Scenic Views",
        places: [
          {
            placeName: "Aguada Fort",
            placeDetails: "Historic Portuguese fort with beautiful Arabian Sea views.",
            placeImageUrl: "https://images.unsplash.com/photo-1582972236019-ea4af5ffe587",
            geoCoordinates: { latitude: 15.492, longitude: 73.7736 },
            ticketPricing: "Free",
            bestTimeToVisit: "Morning or Evening",
            timeToTravel: "35 minutes from Baga",
            timeToSpend: "1.5 hours",
            visitTime: "09:00 AM to 10:30 AM",
          },
          {
            placeName: "Sinquerim Beach",
            placeDetails: "Peaceful beach near Aguada Fort, good for photography and relaxation.",
            placeImageUrl: "https://images.unsplash.com/photo-1524492412937-b28074a5d7da",
            geoCoordinates: { latitude: 15.4993, longitude: 73.7675 },
            ticketPricing: "Free",
            bestTimeToVisit: "Evening",
            timeToTravel: "10 minutes from Aguada Fort",
            timeToSpend: "2 hours",
            visitTime: "04:30 PM to 06:30 PM",
          },
        ],
      },
      day3: {
        theme: "Old Goa and Culture",
        places: [
          {
            placeName: "Basilica of Bom Jesus",
            placeDetails: "UNESCO World Heritage church and one of the most famous places in Old Goa.",
            placeImageUrl: "https://images.unsplash.com/photo-1589308078059-be1415eab4c3",
            geoCoordinates: { latitude: 15.5009, longitude: 73.9116 },
            ticketPricing: "Free",
            bestTimeToVisit: "Morning",
            timeToTravel: "45 minutes from North Goa",
            timeToSpend: "1 hour",
            visitTime: "10:00 AM to 11:00 AM",
          },
        ],
      },
    },
  },

  jaipur: {
    tripDetails: {
      location: "Jaipur, Rajasthan",
      duration: "3 Days",
      budget: "Medium",
      travelers: "Couple / Friends / Family",
    },
    hotelOptions: [
      {
        hotelName: "Pink City Heritage Stay",
        hotelAddress: "MI Road, Jaipur",
        price: "₹2000 - ₹3500 per night",
        hotelImageUrl: "https://images.unsplash.com/photo-1599661046289-e31897846e41",
        geoCoordinates: { latitude: 26.9124, longitude: 75.7873 },
        rating: 4.3,
        description: "Comfortable stay near major city attractions and markets.",
      },
    ],
    itinerary: {
      day1: {
        theme: "Forts and Royal Views",
        places: [
          {
            placeName: "Amber Fort",
            placeDetails: "Grand hilltop fort famous for Rajput architecture and panoramic views.",
            placeImageUrl: "https://images.unsplash.com/photo-1603262110263-fb0112e7cc33",
            geoCoordinates: { latitude: 26.9855, longitude: 75.8513 },
            ticketPricing: "₹100 - ₹500 approx",
            bestTimeToVisit: "Morning",
            timeToTravel: "30-40 minutes from city center",
            timeToSpend: "2-3 hours",
            visitTime: "09:00 AM to 12:00 PM",
          },
          {
            placeName: "Nahargarh Fort",
            placeDetails: "Famous sunset viewpoint overlooking Jaipur city.",
            placeImageUrl: "https://images.unsplash.com/photo-1599661046827-dacde6976549",
            geoCoordinates: { latitude: 26.9373, longitude: 75.8155 },
            ticketPricing: "₹50 - ₹200 approx",
            bestTimeToVisit: "Evening",
            timeToTravel: "35 minutes from Amber Fort",
            timeToSpend: "2 hours",
            visitTime: "04:30 PM to 06:30 PM",
          },
        ],
      },
      day2: {
        theme: "Palaces and City Attractions",
        places: [
          {
            placeName: "City Palace",
            placeDetails: "Royal palace complex with museums, courtyards, and historic architecture.",
            placeImageUrl: "https://images.unsplash.com/photo-1477587458883-47145ed94245",
            geoCoordinates: { latitude: 26.9258, longitude: 75.8237 },
            ticketPricing: "₹200 - ₹700 approx",
            bestTimeToVisit: "Morning",
            timeToTravel: "15 minutes from MI Road",
            timeToSpend: "2 hours",
            visitTime: "10:00 AM to 12:00 PM",
          },
          {
            placeName: "Hawa Mahal",
            placeDetails: "Iconic pink sandstone palace with hundreds of small windows.",
            placeImageUrl: "https://images.unsplash.com/photo-1599661046289-e31897846e41",
            geoCoordinates: { latitude: 26.9239, longitude: 75.8267 },
            ticketPricing: "₹50 - ₹200 approx",
            bestTimeToVisit: "Morning",
            timeToTravel: "5 minutes from City Palace",
            timeToSpend: "1 hour",
            visitTime: "12:15 PM to 01:15 PM",
          },
        ],
      },
      day3: {
        theme: "Markets and Local Food",
        places: [
          {
            placeName: "Johari Bazaar",
            placeDetails: "Famous market for jewelry, handicrafts, clothes, and Rajasthani items.",
            placeImageUrl: "https://images.unsplash.com/photo-1524492412937-b28074a5d7da",
            geoCoordinates: { latitude: 26.9216, longitude: 75.8267 },
            ticketPricing: "Free",
            bestTimeToVisit: "Evening",
            timeToTravel: "15 minutes from city center",
            timeToSpend: "2-3 hours",
            visitTime: "04:00 PM to 07:00 PM",
          },
        ],
      },
    },
  },

  manali: {
    tripDetails: {
      location: "Manali, Himachal Pradesh",
      duration: "3 Days",
      budget: "Medium",
      travelers: "Couple / Friends / Family",
    },
    hotelOptions: [
      {
        hotelName: "Mountain View Cottage",
        hotelAddress: "Old Manali, Himachal Pradesh",
        price: "₹2500 - ₹4500 per night",
        hotelImageUrl: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
        geoCoordinates: { latitude: 32.2432, longitude: 77.1892 },
        rating: 4.4,
        description: "Cozy stay with mountain views, cafes nearby, and peaceful surroundings.",
      },
    ],
    itinerary: {
      day1: {
        theme: "Local Manali Sightseeing",
        places: [
          {
            placeName: "Hadimba Devi Temple",
            placeDetails: "Ancient wooden temple surrounded by tall deodar trees.",
            placeImageUrl: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23",
            geoCoordinates: { latitude: 32.2484, longitude: 77.1806 },
            ticketPricing: "Free",
            bestTimeToVisit: "Morning",
            timeToTravel: "15 minutes from Mall Road",
            timeToSpend: "1 hour",
            visitTime: "09:00 AM to 10:00 AM",
          },
          {
            placeName: "Mall Road Manali",
            placeDetails: "Main shopping and food street in Manali.",
            placeImageUrl: "https://images.unsplash.com/photo-1609948543911-7f01ff385be5",
            geoCoordinates: { latitude: 32.2396, longitude: 77.1887 },
            ticketPricing: "Free",
            bestTimeToVisit: "Evening",
            timeToTravel: "10 minutes from Hadimba Temple",
            timeToSpend: "2 hours",
            visitTime: "05:00 PM to 07:00 PM",
          },
        ],
      },
      day2: {
        theme: "Adventure and Snow Point",
        places: [
          {
            placeName: "Solang Valley",
            placeDetails: "Popular adventure spot for paragliding, ropeway, ATV rides, and snow activities.",
            placeImageUrl: "https://images.unsplash.com/photo-1605540436563-5bca919ae766",
            geoCoordinates: { latitude: 32.3176, longitude: 77.1554 },
            ticketPricing: "Free entry; activities paid",
            bestTimeToVisit: "Morning",
            timeToTravel: "40 minutes from Manali",
            timeToSpend: "3-4 hours",
            visitTime: "09:00 AM to 01:00 PM",
          },
        ],
      },
      day3: {
        theme: "Cafes and Old Manali",
        places: [
          {
            placeName: "Old Manali",
            placeDetails: "Peaceful area known for cafes, hostels, local shops, and river views.",
            placeImageUrl: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
            geoCoordinates: { latitude: 32.2531, longitude: 77.1773 },
            ticketPricing: "Free",
            bestTimeToVisit: "Afternoon to Evening",
            timeToTravel: "15 minutes from Mall Road",
            timeToSpend: "3 hours",
            visitTime: "03:00 PM to 06:00 PM",
          },
        ],
      },
    },
  },

  varanasi: {
    tripDetails: {
      location: "Varanasi, Uttar Pradesh",
      duration: "3 Days",
      budget: "Low to Medium",
      travelers: "Solo / Family / Friends",
    },
    hotelOptions: [
      {
        hotelName: "Ganga View Guest House",
        hotelAddress: "Near Dashashwamedh Ghat, Varanasi",
        price: "₹1500 - ₹3000 per night",
        hotelImageUrl: "https://images.unsplash.com/photo-1561361513-2d000a50f0dc",
        geoCoordinates: { latitude: 25.3069, longitude: 83.0107 },
        rating: 4.1,
        description: "Budget stay near ghats, ideal for experiencing Ganga Aarti and old city walks.",
      },
    ],
    itinerary: {
      day1: {
        theme: "Ghats and Ganga Aarti",
        places: [
          {
            placeName: "Dashashwamedh Ghat",
            placeDetails: "Most famous ghat in Varanasi, known for evening Ganga Aarti.",
            placeImageUrl: "https://images.unsplash.com/photo-1561361513-2d000a50f0dc",
            geoCoordinates: { latitude: 25.3069, longitude: 83.0107 },
            ticketPricing: "Free",
            bestTimeToVisit: "Evening",
            timeToTravel: "Depends on hotel location",
            timeToSpend: "2 hours",
            visitTime: "05:30 PM to 07:30 PM",
          },
        ],
      },
      day2: {
        theme: "Temple and Spiritual Walk",
        places: [
          {
            placeName: "Kashi Vishwanath Temple",
            placeDetails: "One of the most sacred temples dedicated to Lord Shiva.",
            placeImageUrl: "https://images.unsplash.com/photo-1627894483216-2138af692e32",
            geoCoordinates: { latitude: 25.3109, longitude: 83.0107 },
            ticketPricing: "Free",
            bestTimeToVisit: "Early Morning",
            timeToTravel: "10 minutes from Dashashwamedh Ghat",
            timeToSpend: "1-2 hours",
            visitTime: "06:00 AM to 08:00 AM",
          },
          {
            placeName: "Sarnath",
            placeDetails: "Important Buddhist site where Gautam Buddha gave his first sermon.",
            placeImageUrl: "https://images.unsplash.com/photo-1605649487212-47bdab064df7",
            geoCoordinates: { latitude: 25.3762, longitude: 83.022 },
            ticketPricing: "₹20 - ₹300 approx",
            bestTimeToVisit: "Afternoon",
            timeToTravel: "40 minutes from Varanasi city",
            timeToSpend: "2-3 hours",
            visitTime: "02:00 PM to 05:00 PM",
          },
        ],
      },
      day3: {
        theme: "Morning Boat Ride",
        places: [
          {
            placeName: "Ganga Boat Ride",
            placeDetails: "Peaceful sunrise boat ride covering major ghats of Varanasi.",
            placeImageUrl: "https://images.unsplash.com/photo-1561361513-2d000a50f0dc",
            geoCoordinates: { latitude: 25.3069, longitude: 83.0107 },
            ticketPricing: "₹200 - ₹800 approx",
            bestTimeToVisit: "Sunrise",
            timeToTravel: "Walking distance from ghat area",
            timeToSpend: "1-2 hours",
            visitTime: "05:30 AM to 07:00 AM",
          },
        ],
      },
    },
  },

  kolkata: {
    tripDetails: {
      location: "Kolkata, West Bengal",
      duration: "3 Days",
      budget: "Low to Medium",
      travelers: "Solo / Family / Friends",
    },
    hotelOptions: [
      {
        hotelName: "Park Street Comfort Stay",
        hotelAddress: "Park Street, Kolkata",
        price: "₹2000 - ₹4000 per night",
        hotelImageUrl: "https://images.unsplash.com/photo-1566073771259-6a8506099945",
        geoCoordinates: { latitude: 22.5546, longitude: 88.3507 },
        rating: 4.2,
        description: "Good stay near restaurants, metro access, and central Kolkata attractions.",
      },
    ],
    itinerary: {
      day1: {
        theme: "Colonial Kolkata and Local Food",
        places: [
          {
            placeName: "Victoria Memorial",
            placeDetails: "Iconic white marble monument and museum surrounded by beautiful gardens.",
            placeImageUrl: "https://images.unsplash.com/photo-1558431382-27e303142255",
            geoCoordinates: { latitude: 22.5448, longitude: 88.3426 },
            ticketPricing: "₹30 - ₹500 approx",
            bestTimeToVisit: "Morning",
            timeToTravel: "15 minutes from Park Street",
            timeToSpend: "2 hours",
            visitTime: "09:00 AM to 11:00 AM",
          },
          {
            placeName: "Park Street",
            placeDetails: "Famous food and nightlife street known for restaurants, cafes, and heritage vibe.",
            placeImageUrl: "https://images.unsplash.com/photo-1504674900247-0877df9cc836",
            geoCoordinates: { latitude: 22.5546, longitude: 88.3507 },
            ticketPricing: "Free",
            bestTimeToVisit: "Evening",
            timeToTravel: "15 minutes from Victoria Memorial",
            timeToSpend: "2-3 hours",
            visitTime: "06:00 PM to 09:00 PM",
          },
        ],
      },
      day2: {
        theme: "Spiritual and Heritage Kolkata",
        places: [
          {
            placeName: "Dakshineswar Kali Temple",
            placeDetails: "Famous temple dedicated to Goddess Kali located near the Hooghly River.",
            placeImageUrl: "https://images.unsplash.com/photo-1605649487212-47bdab064df7",
            geoCoordinates: { latitude: 22.6549, longitude: 88.3573 },
            ticketPricing: "Free",
            bestTimeToVisit: "Morning",
            timeToTravel: "45 minutes from central Kolkata",
            timeToSpend: "1.5 hours",
            visitTime: "08:00 AM to 09:30 AM",
          },
          {
            placeName: "Belur Math",
            placeDetails: "Peaceful spiritual campus founded by Swami Vivekananda's Ramakrishna Mission.",
            placeImageUrl: "https://images.unsplash.com/photo-1524492412937-b28074a5d7da",
            geoCoordinates: { latitude: 22.6326, longitude: 88.3559 },
            ticketPricing: "Free",
            bestTimeToVisit: "Evening",
            timeToTravel: "20 minutes from Dakshineswar",
            timeToSpend: "2 hours",
            visitTime: "04:00 PM to 06:00 PM",
          },
        ],
      },
      day3: {
        theme: "Markets and River View",
        places: [
          {
            placeName: "Howrah Bridge",
            placeDetails: "Historic cantilever bridge and one of the most famous landmarks of Kolkata.",
            placeImageUrl: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
            geoCoordinates: { latitude: 22.5851, longitude: 88.3468 },
            ticketPricing: "Free",
            bestTimeToVisit: "Morning or Evening",
            timeToTravel: "25 minutes from Park Street",
            timeToSpend: "1 hour",
            visitTime: "07:00 AM to 08:00 AM",
          },
          {
            placeName: "New Market",
            placeDetails: "Popular shopping market for clothes, accessories, food, and souvenirs.",
            placeImageUrl: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad",
            geoCoordinates: { latitude: 22.5616, longitude: 88.3527 },
            ticketPricing: "Free",
            bestTimeToVisit: "Afternoon",
            timeToTravel: "20 minutes from Howrah Bridge",
            timeToSpend: "2 hours",
            visitTime: "03:00 PM to 05:00 PM",
          },
        ],
      },
    },
  },

  mumbai: {
    tripDetails: {
      location: "Mumbai, Maharashtra",
      duration: "3 Days",
      budget: "Medium",
      travelers: "Solo / Friends / Family",
    },
    hotelOptions: [
      {
        hotelName: "Colaba City Stay",
        hotelAddress: "Colaba, Mumbai",
        price: "₹3000 - ₹6000 per night",
        hotelImageUrl: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b",
        geoCoordinates: { latitude: 18.9067, longitude: 72.8147 },
        rating: 4.1,
        description: "Good location near Gateway of India, Marine Drive, and South Mumbai attractions.",
      },
    ],
    itinerary: {
      day1: {
        theme: "South Mumbai Icons",
        places: [
          {
            placeName: "Gateway of India",
            placeDetails: "Famous sea-facing monument and one of Mumbai's most iconic landmarks.",
            placeImageUrl: "https://images.unsplash.com/photo-1570168007204-dfb528c6958f",
            geoCoordinates: { latitude: 18.922, longitude: 72.8347 },
            ticketPricing: "Free",
            bestTimeToVisit: "Morning",
            timeToTravel: "10 minutes from Colaba",
            timeToSpend: "1 hour",
            visitTime: "08:00 AM to 09:00 AM",
          },
          {
            placeName: "Marine Drive",
            placeDetails: "Beautiful sea-facing promenade also known as Queen's Necklace.",
            placeImageUrl: "https://images.unsplash.com/photo-1529253355930-ddbe423a2ac7",
            geoCoordinates: { latitude: 18.9432, longitude: 72.8234 },
            ticketPricing: "Free",
            bestTimeToVisit: "Evening",
            timeToTravel: "20 minutes from Gateway of India",
            timeToSpend: "2 hours",
            visitTime: "05:30 PM to 07:30 PM",
          },
        ],
      },
      day2: {
        theme: "Caves and Heritage",
        places: [
          {
            placeName: "Elephanta Caves",
            placeDetails: "UNESCO World Heritage rock-cut caves located on Elephanta Island.",
            placeImageUrl: "https://images.unsplash.com/photo-1605649487212-47bdab064df7",
            geoCoordinates: { latitude: 18.9633, longitude: 72.9315 },
            ticketPricing: "₹40 - ₹600 approx plus ferry",
            bestTimeToVisit: "Morning",
            timeToTravel: "1 hour by ferry from Gateway of India",
            timeToSpend: "3-4 hours",
            visitTime: "09:00 AM to 01:00 PM",
          },
          {
            placeName: "Chhatrapati Shivaji Maharaj Terminus",
            placeDetails: "Historic railway station known for stunning Gothic architecture.",
            placeImageUrl: "https://images.unsplash.com/photo-1524492412937-b28074a5d7da",
            geoCoordinates: { latitude: 18.9402, longitude: 72.8356 },
            ticketPricing: "Free from outside",
            bestTimeToVisit: "Evening",
            timeToTravel: "20 minutes from Colaba",
            timeToSpend: "30-60 minutes",
            visitTime: "06:00 PM to 07:00 PM",
          },
        ],
      },
      day3: {
        theme: "Beach and Bollywood Vibe",
        places: [
          {
            placeName: "Juhu Beach",
            placeDetails: "Popular beach famous for street food like pav bhaji, bhel puri, and gola.",
            placeImageUrl: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
            geoCoordinates: { latitude: 19.0988, longitude: 72.8267 },
            ticketPricing: "Free",
            bestTimeToVisit: "Evening",
            timeToTravel: "45-60 minutes from South Mumbai",
            timeToSpend: "2 hours",
            visitTime: "05:00 PM to 07:00 PM",
          },
        ],
      },
    },
  },

  kashmir: {
    tripDetails: {
      location: "Kashmir",
      duration: "3 Days",
      budget: "Medium to High",
      travelers: "Couple / Family / Friends",
    },
    hotelOptions: [
      {
        hotelName: "Srinagar Houseboat Stay",
        hotelAddress: "Dal Lake, Srinagar",
        price: "₹3500 - ₹7000 per night",
        hotelImageUrl: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
        geoCoordinates: { latitude: 34.0837, longitude: 74.7973 },
        rating: 4.5,
        description: "Traditional houseboat experience on Dal Lake with scenic mountain views.",
      },
    ],
    itinerary: {
      day1: {
        theme: "Srinagar and Dal Lake",
        places: [
          {
            placeName: "Dal Lake",
            placeDetails: "Famous lake known for shikara rides, houseboats, and mountain views.",
            placeImageUrl: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
            geoCoordinates: { latitude: 34.0837, longitude: 74.7973 },
            ticketPricing: "Shikara ride ₹800 - ₹2000 approx",
            bestTimeToVisit: "Morning or Evening",
            timeToTravel: "Within Srinagar",
            timeToSpend: "2 hours",
            visitTime: "07:00 AM to 09:00 AM",
          },
          {
            placeName: "Mughal Gardens",
            placeDetails: "Beautiful gardens including Shalimar Bagh and Nishat Bagh.",
            placeImageUrl: "https://images.unsplash.com/photo-1524492412937-b28074a5d7da",
            geoCoordinates: { latitude: 34.1491, longitude: 74.8737 },
            ticketPricing: "₹20 - ₹50 approx",
            bestTimeToVisit: "Afternoon",
            timeToTravel: "30 minutes from Dal Lake",
            timeToSpend: "2 hours",
            visitTime: "03:00 PM to 05:00 PM",
          },
        ],
      },
      day2: {
        theme: "Gulmarg Snow and Adventure",
        places: [
          {
            placeName: "Gulmarg",
            placeDetails: "Famous hill station known for snow, gondola rides, skiing, and meadows.",
            placeImageUrl: "https://images.unsplash.com/photo-1605540436563-5bca919ae766",
            geoCoordinates: { latitude: 34.0484, longitude: 74.3805 },
            ticketPricing: "Gondola/activity charges extra",
            bestTimeToVisit: "Morning",
            timeToTravel: "2 hours from Srinagar",
            timeToSpend: "5-6 hours",
            visitTime: "09:00 AM to 03:00 PM",
          },
        ],
      },
      day3: {
        theme: "Pahalgam Valley",
        places: [
          {
            placeName: "Pahalgam",
            placeDetails: "Scenic valley known for riverside views, pine forests, and photography.",
            placeImageUrl: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
            geoCoordinates: { latitude: 34.0153, longitude: 75.3156 },
            ticketPricing: "Free; local taxi charges extra",
            bestTimeToVisit: "Morning to Afternoon",
            timeToTravel: "2.5 hours from Srinagar",
            timeToSpend: "5 hours",
            visitTime: "09:00 AM to 02:00 PM",
          },
        ],
      },
    },
  },

  sikkim: {
    tripDetails: {
      location: "Sikkim",
      duration: "3 Days",
      budget: "Medium",
      travelers: "Couple / Family / Friends",
    },
    hotelOptions: [
      {
        hotelName: "Gangtok Valley View Hotel",
        hotelAddress: "MG Marg, Gangtok",
        price: "₹2500 - ₹5000 per night",
        hotelImageUrl: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
        geoCoordinates: { latitude: 27.3314, longitude: 88.6138 },
        rating: 4.3,
        description: "Comfortable stay near MG Marg with easy access to cafes, taxis, and viewpoints.",
      },
    ],
    itinerary: {
      day1: {
        theme: "Gangtok Local Sightseeing",
        places: [
          {
            placeName: "MG Marg",
            placeDetails: "Main walking street of Gangtok with cafes, shops, and local vibe.",
            placeImageUrl: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad",
            geoCoordinates: { latitude: 27.3314, longitude: 88.6138 },
            ticketPricing: "Free",
            bestTimeToVisit: "Evening",
            timeToTravel: "Depends on hotel location",
            timeToSpend: "2 hours",
            visitTime: "05:00 PM to 07:00 PM",
          },
          {
            placeName: "Tashi View Point",
            placeDetails: "Popular viewpoint for Himalayan mountain views on clear days.",
            placeImageUrl: "https://images.unsplash.com/photo-1605540436563-5bca919ae766",
            geoCoordinates: { latitude: 27.3675, longitude: 88.6066 },
            ticketPricing: "Free",
            bestTimeToVisit: "Early Morning",
            timeToTravel: "30 minutes from MG Marg",
            timeToSpend: "1 hour",
            visitTime: "06:00 AM to 07:00 AM",
          },
        ],
      },
      day2: {
        theme: "Lake and Snow Route",
        places: [
          {
            placeName: "Tsomgo Lake",
            placeDetails: "High-altitude glacial lake surrounded by mountains.",
            placeImageUrl: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
            geoCoordinates: { latitude: 27.3741, longitude: 88.7626 },
            ticketPricing: "Permit required; taxi charges extra",
            bestTimeToVisit: "Morning",
            timeToTravel: "2 hours from Gangtok",
            timeToSpend: "2 hours",
            visitTime: "09:00 AM to 11:00 AM",
          },
          {
            placeName: "Baba Mandir",
            placeDetails: "Popular spiritual and tourist place near Tsomgo Lake route.",
            placeImageUrl: "https://images.unsplash.com/photo-1524492412937-b28074a5d7da",
            geoCoordinates: { latitude: 27.3499, longitude: 88.8374 },
            ticketPricing: "Permit/taxi charges",
            bestTimeToVisit: "Afternoon",
            timeToTravel: "45 minutes from Tsomgo Lake",
            timeToSpend: "1 hour",
            visitTime: "12:00 PM to 01:00 PM",
          },
        ],
      },
      day3: {
        theme: "Monastery and Culture",
        places: [
          {
            placeName: "Rumtek Monastery",
            placeDetails: "Important Buddhist monastery known for peaceful surroundings and architecture.",
            placeImageUrl: "https://images.unsplash.com/photo-1561361513-2d000a50f0dc",
            geoCoordinates: { latitude: 27.2895, longitude: 88.5618 },
            ticketPricing: "₹10 - ₹50 approx",
            bestTimeToVisit: "Morning",
            timeToTravel: "1 hour from Gangtok",
            timeToSpend: "2 hours",
            visitTime: "10:00 AM to 12:00 PM",
          },
        ],
      },
    },
  },

  hyderabad: {
    tripDetails: {
      location: "Hyderabad, Telangana",
      duration: "3 Days",
      budget: "Low to Medium",
      travelers: "Family / Friends / Solo",
    },
    hotelOptions: [
      {
        hotelName: "Banjara Hills City Stay",
        hotelAddress: "Banjara Hills, Hyderabad",
        price: "₹2500 - ₹5000 per night",
        hotelImageUrl: "https://images.unsplash.com/photo-1566073771259-6a8506099945",
        geoCoordinates: { latitude: 17.4239, longitude: 78.4483 },
        rating: 4.2,
        description: "Good location with access to restaurants, shopping areas, and major attractions.",
      },
    ],
    itinerary: {
      day1: {
        theme: "Historic Hyderabad",
        places: [
          {
            placeName: "Charminar",
            placeDetails: "Iconic monument and symbol of Hyderabad located near old markets.",
            placeImageUrl: "https://images.unsplash.com/photo-1570168007204-dfb528c6958f",
            geoCoordinates: { latitude: 17.3616, longitude: 78.4747 },
            ticketPricing: "₹25 - ₹300 approx",
            bestTimeToVisit: "Morning",
            timeToTravel: "40 minutes from Banjara Hills",
            timeToSpend: "1.5 hours",
            visitTime: "09:00 AM to 10:30 AM",
          },
          {
            placeName: "Laad Bazaar",
            placeDetails: "Famous market near Charminar known for bangles, pearls, and street shopping.",
            placeImageUrl: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad",
            geoCoordinates: { latitude: 17.3613, longitude: 78.4734 },
            ticketPricing: "Free",
            bestTimeToVisit: "Afternoon",
            timeToTravel: "Walking distance from Charminar",
            timeToSpend: "2 hours",
            visitTime: "11:00 AM to 01:00 PM",
          },
        ],
      },
      day2: {
        theme: "Fort and Lake",
        places: [
          {
            placeName: "Golconda Fort",
            placeDetails: "Historic fort famous for architecture, acoustic design, and city views.",
            placeImageUrl: "https://images.unsplash.com/photo-1524492412937-b28074a5d7da",
            geoCoordinates: { latitude: 17.3833, longitude: 78.4011 },
            ticketPricing: "₹25 - ₹300 approx",
            bestTimeToVisit: "Morning",
            timeToTravel: "30 minutes from Banjara Hills",
            timeToSpend: "2-3 hours",
            visitTime: "09:00 AM to 12:00 PM",
          },
          {
            placeName: "Hussain Sagar Lake",
            placeDetails: "Large lake with Buddha statue and evening boating options.",
            placeImageUrl: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
            geoCoordinates: { latitude: 17.4239, longitude: 78.4738 },
            ticketPricing: "Free; boating paid",
            bestTimeToVisit: "Evening",
            timeToTravel: "30 minutes from Golconda Fort",
            timeToSpend: "2 hours",
            visitTime: "05:00 PM to 07:00 PM",
          },
        ],
      },
      day3: {
        theme: "Film City Experience",
        places: [
          {
            placeName: "Ramoji Film City",
            placeDetails: "Massive film studio complex with guided tours, shows, and attractions.",
            placeImageUrl: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
            geoCoordinates: { latitude: 17.2543, longitude: 78.6808 },
            ticketPricing: "₹1200+ approx",
            bestTimeToVisit: "Full Day",
            timeToTravel: "1.5 hours from city",
            timeToSpend: "6-7 hours",
            visitTime: "09:00 AM to 05:00 PM",
          },
        ],
      },
    },
  },

  bodhgaya: {
    tripDetails: {
      location: "Bodh Gaya, Bihar",
      duration: "3 Days",
      budget: "Low to Medium",
      travelers: "Solo / Family / Spiritual Trip",
    },
    hotelOptions: [
      {
        hotelName: "Mahabodhi Guest Stay",
        hotelAddress: "Near Mahabodhi Temple, Bodh Gaya",
        price: "₹1200 - ₹3000 per night",
        hotelImageUrl: "https://images.unsplash.com/photo-1566073771259-6a8506099945",
        geoCoordinates: { latitude: 24.6951, longitude: 84.9913 },
        rating: 4.1,
        description: "Budget stay near temple area, suitable for spiritual and peaceful trips.",
      },
    ],
    itinerary: {
      day1: {
        theme: "Mahabodhi Temple and Peace Walk",
        places: [
          {
            placeName: "Mahabodhi Temple",
            placeDetails: "UNESCO World Heritage site where Gautam Buddha attained enlightenment.",
            placeImageUrl: "https://images.unsplash.com/photo-1605649487212-47bdab064df7",
            geoCoordinates: { latitude: 24.6951, longitude: 84.9913 },
            ticketPricing: "Free",
            bestTimeToVisit: "Morning",
            timeToTravel: "Depends on hotel location",
            timeToSpend: "2 hours",
            visitTime: "07:00 AM to 09:00 AM",
          },
          {
            placeName: "Bodhi Tree",
            placeDetails: "Sacred tree inside Mahabodhi complex associated with Buddha's enlightenment.",
            placeImageUrl: "https://images.unsplash.com/photo-1524492412937-b28074a5d7da",
            geoCoordinates: { latitude: 24.6951, longitude: 84.9913 },
            ticketPricing: "Included with temple visit",
            bestTimeToVisit: "Morning",
            timeToTravel: "Inside Mahabodhi Temple complex",
            timeToSpend: "1 hour",
            visitTime: "09:00 AM to 10:00 AM",
          },
        ],
      },
      day2: {
        theme: "Monasteries and Culture",
        places: [
          {
            placeName: "Great Buddha Statue",
            placeDetails: "Large seated Buddha statue and peaceful surrounding garden.",
            placeImageUrl: "https://images.unsplash.com/photo-1561361513-2d000a50f0dc",
            geoCoordinates: { latitude: 24.6891, longitude: 84.9867 },
            ticketPricing: "Free",
            bestTimeToVisit: "Evening",
            timeToTravel: "10 minutes from Mahabodhi Temple",
            timeToSpend: "1 hour",
            visitTime: "04:00 PM to 05:00 PM",
          },
          {
            placeName: "Thai Monastery",
            placeDetails: "Beautiful Buddhist monastery known for Thai-style architecture.",
            placeImageUrl: "https://images.unsplash.com/photo-1524492412937-b28074a5d7da",
            geoCoordinates: { latitude: 24.696, longitude: 84.9876 },
            ticketPricing: "Free",
            bestTimeToVisit: "Afternoon",
            timeToTravel: "10 minutes from Great Buddha Statue",
            timeToSpend: "1 hour",
            visitTime: "05:00 PM to 06:00 PM",
          },
        ],
      },
      day3: {
        theme: "Nearby Spiritual Sites",
        places: [
          {
            placeName: "Dungeshwari Cave Temples",
            placeDetails: "Ancient caves where Buddha is believed to have meditated before enlightenment.",
            placeImageUrl: "https://images.unsplash.com/photo-1605649487212-47bdab064df7",
            geoCoordinates: { latitude: 24.7466, longitude: 85.0126 },
            ticketPricing: "Free",
            bestTimeToVisit: "Morning",
            timeToTravel: "40 minutes from Bodh Gaya",
            timeToSpend: "2 hours",
            visitTime: "09:00 AM to 11:00 AM",
          },
        ],
      },
    },
  },

  delhi: {
    tripDetails: {
      location: "Delhi",
      duration: "3 Days",
      budget: "Low to Medium",
      travelers: "Family / Friends / Solo",
    },
    hotelOptions: [
      {
        hotelName: "Connaught Place City Hotel",
        hotelAddress: "Connaught Place, New Delhi",
        price: "₹2500 - ₹5500 per night",
        hotelImageUrl: "https://images.unsplash.com/photo-1566073771259-6a8506099945",
        geoCoordinates: { latitude: 28.6315, longitude: 77.2167 },
        rating: 4.1,
        description: "Central location with metro connectivity and easy access to major attractions.",
      },
    ],
    itinerary: {
      day1: {
        theme: "Old Delhi Heritage",
        places: [
          {
            placeName: "Red Fort",
            placeDetails: "Historic Mughal fort and UNESCO World Heritage site.",
            placeImageUrl: "https://images.unsplash.com/photo-1587474260584-136574528ed5",
            geoCoordinates: { latitude: 28.6562, longitude: 77.241 },
            ticketPricing: "₹35 - ₹500 approx",
            bestTimeToVisit: "Morning",
            timeToTravel: "25 minutes from Connaught Place",
            timeToSpend: "2 hours",
            visitTime: "09:00 AM to 11:00 AM",
          },
          {
            placeName: "Chandni Chowk",
            placeDetails: "Famous old market known for street food, shopping, and heritage lanes.",
            placeImageUrl: "https://images.unsplash.com/photo-1504674900247-0877df9cc836",
            geoCoordinates: { latitude: 28.6506, longitude: 77.2303 },
            ticketPricing: "Free",
            bestTimeToVisit: "Afternoon",
            timeToTravel: "10 minutes from Red Fort",
            timeToSpend: "2 hours",
            visitTime: "12:00 PM to 02:00 PM",
          },
        ],
      },
      day2: {
        theme: "New Delhi Monuments",
        places: [
          {
            placeName: "India Gate",
            placeDetails: "War memorial and one of the most popular evening spots in Delhi.",
            placeImageUrl: "https://images.unsplash.com/photo-1587474260584-136574528ed5",
            geoCoordinates: { latitude: 28.6129, longitude: 77.2295 },
            ticketPricing: "Free",
            bestTimeToVisit: "Evening",
            timeToTravel: "15 minutes from Connaught Place",
            timeToSpend: "1 hour",
            visitTime: "05:00 PM to 06:00 PM",
          },
          {
            placeName: "Qutub Minar",
            placeDetails: "UNESCO World Heritage monument and one of Delhi's most famous landmarks.",
            placeImageUrl: "https://images.unsplash.com/photo-1524492412937-b28074a5d7da",
            geoCoordinates: { latitude: 28.5245, longitude: 77.1855 },
            ticketPricing: "₹35 - ₹600 approx",
            bestTimeToVisit: "Morning",
            timeToTravel: "40 minutes from Connaught Place",
            timeToSpend: "2 hours",
            visitTime: "10:00 AM to 12:00 PM",
          },
        ],
      },
      day3: {
        theme: "Temple and Shopping",
        places: [
          {
            placeName: "Akshardham Temple",
            placeDetails: "Large temple complex known for architecture, exhibitions, and evening water show.",
            placeImageUrl: "https://images.unsplash.com/photo-1605649487212-47bdab064df7",
            geoCoordinates: { latitude: 28.6127, longitude: 77.2773 },
            ticketPricing: "Free entry; exhibitions paid",
            bestTimeToVisit: "Afternoon to Evening",
            timeToTravel: "35 minutes from Connaught Place",
            timeToSpend: "3-4 hours",
            visitTime: "03:00 PM to 07:00 PM",
          },
        ],
      },
    },
  },
};

function getTripFromPrompt(prompt = "") {
  const text = prompt.toLowerCase();

  if (text.includes("kolkata") || text.includes("calcutta")) return indiaTripPlans.kolkata;
  if (text.includes("mumbai") || text.includes("bombay")) return indiaTripPlans.mumbai;
  if (
    text.includes("kashmir") ||
    text.includes("srinagar") ||
    text.includes("gulmarg") ||
    text.includes("pahalgam")
  ) {
    return indiaTripPlans.kashmir;
  }
  if (text.includes("sikkim") || text.includes("gangtok")) return indiaTripPlans.sikkim;
  if (text.includes("hyderabad") || text.includes("telangana")) return indiaTripPlans.hyderabad;
  if (text.includes("bodhgaya") || text.includes("bodh gaya") || text.includes("gaya")) {
    return indiaTripPlans.bodhgaya;
  }
  if (text.includes("delhi") || text.includes("new delhi")) return indiaTripPlans.delhi;
  if (text.includes("jaipur") || text.includes("rajasthan")) return indiaTripPlans.jaipur;
  if (text.includes("manali") || text.includes("himachal")) return indiaTripPlans.manali;
  if (text.includes("varanasi") || text.includes("banaras") || text.includes("kashi")) {
    return indiaTripPlans.varanasi;
  }
  if (text.includes("goa")) return indiaTripPlans.goa;

  return indiaTripPlans.delhi;
}

export const chatSession = {
  async sendMessage(prompt) {
    const selectedTrip = getTripFromPrompt(prompt);

    return {
      response: {
        text: () => JSON.stringify(selectedTrip),
      },
    };
  },
};