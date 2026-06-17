const LOCAL_TRIPS_KEY = "trekTailorTrips";

export const getLocalTrips = () => {
  try {
    const trips = localStorage.getItem(LOCAL_TRIPS_KEY);
    return trips ? JSON.parse(trips) : [];
  } catch (error) {
    console.error("Error reading trips from localStorage:", error);
    return [];
  }
};

export const saveTripToLocalStorage = (trip) => {
  try {
    const existingTrips = getLocalTrips();

    const updatedTrips = [
      trip,
      ...existingTrips.filter((item) => item.id !== trip.id),
    ];

    localStorage.setItem(LOCAL_TRIPS_KEY, JSON.stringify(updatedTrips));
  } catch (error) {
    console.error("Error saving trip to localStorage:", error);
  }
};

export const getLocalTripById = (id) => {
  const trips = getLocalTrips();
  return trips.find((trip) => trip.id === id);
};

export const deleteLocalTripById = (id) => {
  const trips = getLocalTrips();
  const updatedTrips = trips.filter((trip) => trip.id !== id);
  localStorage.setItem(LOCAL_TRIPS_KEY, JSON.stringify(updatedTrips));
};