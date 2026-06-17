# TrekTailor - AI Trip Planner

TrekTailor is a responsive travel planning web application built using React, Vite, and Tailwind CSS. It allows users to search destinations, generate structured trip plans, view hotel recommendations, explore day-wise itineraries, and save generated trips locally for future access.

## Features

* Search-based destination selection for popular Indian tourist places
* Dynamic trip itinerary generation with destination-specific plans
* Day-wise travel plan with places, timings, ticket pricing, and travel details
* Hotel recommendation section with pricing and ratings
* Google OAuth authentication
* Firebase Firestore support for storing generated trips
* localStorage support to keep trips available after page refresh
* Responsive UI for mobile, tablet, and desktop screens
* Fallback destination images for better user experience
* Clean and reusable React component structure

## Tech Stack

* React.js
* Vite
* Tailwind CSS
* JavaScript
* Firebase Firestore
* Google OAuth
* localStorage
* React Router
* React Icons
* Lucide React

## Supported Destinations

* Goa
* Jaipur
* Manali
* Varanasi
* Kolkata
* Mumbai
* Kashmir
* Sikkim
* Hyderabad
* Bodh Gaya
* Delhi

## Installation and Setup

Clone the repository:

```bash
git clone https://github.com/princeraj24/trektailor-ai-trip-planner.git
```

Go to the project folder:

```bash
cd trektailor-ai-trip-planner
```

Install dependencies:

```bash
npm install
```

Create a `.env` file in the root directory and add your environment variables:

```env
VITE_GOOGLE_AUTH_CLIENT_ID=your_google_oauth_client_id
VITE_GEMINI_API_KEY=your_gemini_api_key
VITE_UNSPLASH_ACCESS_KEY=your_unsplash_access_key
```

Start the development server:

```bash
npm run dev
```

Open the project in browser:

```text
http://localhost:5173
```

Build the project:

```bash
npm run build
```

## Project Highlights

* Built a responsive travel planner web app using React, Vite, and Tailwind CSS.
* Implemented searchable destination selection for Indian tourist locations.
* Added mock AI response handling for itinerary generation during API quota limitations.
* Integrated localStorage to keep generated trips available after refresh.
* Added Firebase Firestore support for saving trip data.
* Improved UI with responsive cards, fallback images, and clean trip summary sections.

## Future Improvements

* Add live Gemini API integration after quota activation
* Deploy the project on Vercel
* Add map-based route visualization
* Add user-specific saved trip dashboard
* Add filters for budget, season, and trip category

## Author

**Prince Raj**

* Email: [princeraj2403i@gmail.com](mailto:princeraj2403i@gmail.com)
* GitHub: https://github.com/princeraj24
* LinkedIn: https://www.linkedin.com/in/itsprince-raj/

## Live Demo

https://trektailor-ai-trip-planner.vercel.app

## License

This project is created for educational and portfolio purposes.
