import React, { useEffect, useState } from "react";
import { FaCalendarAlt, FaDollarSign, FaUserFriends, FaMapMarkerAlt } from "react-icons/fa";

const unsplash = import.meta.env.VITE_UNSPLASH_ACCESS_KEY;

const DEFAULT_IMAGE =
  "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee";

const DESTINATION_FALLBACK_IMAGES = {
  goa: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2",
  jaipur: "https://images.unsplash.com/photo-1603262110263-fb0112e7cc33",
  manali: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
  varanasi: "https://images.unsplash.com/photo-1561361513-2d000a50f0dc",
  kolkata: "https://images.unsplash.com/photo-1558431382-27e303142255",
  mumbai: "https://images.unsplash.com/photo-1570168007204-dfb528c6958f",
  kashmir: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
  sikkim: "https://images.unsplash.com/photo-1605540436563-5bca919ae766",
  hyderabad: "https://images.unsplash.com/photo-1570168007204-dfb528c6958f",
  bodhgaya: "https://images.unsplash.com/photo-1605649487212-47bdab064df7",
  delhi: "https://images.unsplash.com/photo-1587474260584-136574528ed5",
};

function InfoSection({ trip }) {
  const [imageUrl, setImageUrl] = useState(DEFAULT_IMAGE);
  const [imageLoading, setImageLoading] = useState(true);

  const getLocationName = () => {
    const location = trip?.userSelection?.location;

    if (typeof location === "string") {
      return location;
    }

    return location?.name || location?.display_name || "Your Destination";
  };

  const getFallbackImage = (placeName) => {
    const key = placeName?.toLowerCase();

    return DESTINATION_FALLBACK_IMAGES[key] || DEFAULT_IMAGE;
  };

  useEffect(() => {
    if (trip) {
      GetPlacePhoto();
    }
  }, [trip]);

  const GetPlacePhoto = async () => {
    setImageLoading(true);

    const placeName = getLocationName();

    if (!placeName || placeName === "Your Destination") {
      setImageUrl(DEFAULT_IMAGE);
      setImageLoading(false);
      return;
    }

    const fallbackImage = getFallbackImage(placeName);

    // If Unsplash key is not available, use fallback image directly
    if (!unsplash) {
      setImageUrl(fallbackImage);
      setImageLoading(false);
      return;
    }

    try {
      const unsplashRes = await fetch(
        `https://api.unsplash.com/search/photos?query=${encodeURIComponent(
          placeName + " India travel"
        )}&client_id=${unsplash}`
      );

      const unsplashData = await unsplashRes.json();
      const imgUrl = unsplashData?.results?.[0]?.urls?.regular;

      setImageUrl(imgUrl || fallbackImage);
    } catch (err) {
      console.error("Error fetching image from Unsplash:", err);
      setImageUrl(fallbackImage);
    } finally {
      setImageLoading(false);
    }
  };

  const locationName = getLocationName();

  return (
    <div className="mb-12">
      <div className="relative h-80 md:h-96 lg:h-[30rem] rounded-2xl overflow-hidden shadow-lg">
        {imageLoading && (
          <div className="absolute inset-0 w-full h-full bg-gray-200 animate-pulse flex items-center justify-center z-10">
            <div className="text-gray-400">Loading image...</div>
          </div>
        )}

        <img
          src={imageUrl}
          className="w-full h-full object-cover transition-opacity duration-300"
          alt={locationName}
          onLoad={() => setImageLoading(false)}
          onError={() => {
            setImageUrl(DEFAULT_IMAGE);
            setImageLoading(false);
          }}
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end">
          <div className="p-6 text-white">
            <h1 className="font-bold text-3xl md:text-4xl mb-2">
              {locationName}
            </h1>
            <p className="text-gray-200">Your personalized travel itinerary</p>
          </div>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-xl shadow-sm flex items-center gap-3">
          <div className="p-2 bg-blue-100 rounded-lg">
            <FaCalendarAlt className="text-blue-600" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Duration</p>
            <p className="font-semibold">
              {trip?.userSelection?.noOfDays} Days
            </p>
          </div>
        </div>

        <div className="bg-white p-4 rounded-xl shadow-sm flex items-center gap-3">
          <div className="p-2 bg-green-100 rounded-lg">
            <FaDollarSign className="text-green-600" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Budget</p>
            <p className="font-semibold">{trip?.userSelection?.Budget}</p>
          </div>
        </div>

        <div className="bg-white p-4 rounded-xl shadow-sm flex items-center gap-3">
          <div className="p-2 bg-purple-100 rounded-lg">
            <FaUserFriends className="text-purple-600" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Travelers</p>
            <p className="font-semibold">{trip?.userSelection?.traveller}</p>
          </div>
        </div>

        <div className="bg-white p-4 rounded-xl shadow-sm flex items-center gap-3">
          <div className="p-2 bg-orange-100 rounded-lg">
            <FaMapMarkerAlt className="text-orange-600" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Destination</p>
            <p className="font-semibold truncate">{locationName}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default InfoSection;