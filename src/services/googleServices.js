// Note: This is a structured mock for Google Services integration.
// To use actual services, install Firebase and Google Maps SDKs and replace this mock logic.

/**
 * MOCK: Initialize Analytics
 */
export const initAnalytics = () => {
  console.log("Mock Analytics Initialized");
};

/**
 * MOCK: Log Custom Event
 * @param {string} eventName 
 * @param {object} eventParams 
 */
export const logEvent = (eventName, eventParams = {}) => {
  console.log(`[Analytics] Event: ${eventName}`, eventParams);
};

/**
 * MOCK: Fetch Polling Station Data (Simulating Google Maps Places API)
 * @param {string} userPincode 
 * @returns {Promise<object>}
 */
export const fetchNearestPollingStation = async (userPincode) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        id: "poll_stat_1",
        name: "Community Center Polling Booth",
        address: "123 Civic Road, " + userPincode,
        distance: "1.2 km",
        lat: 28.6139,
        lng: 77.2090
      });
    }, 800); // Simulate network delay
  });
};

/**
 * MOCK: User Authentication (Simulating Firebase Auth)
 */
export const authenticateUser = async (email, password) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        uid: "user_123",
        email: email,
        token: "mock_jwt_token_xyz"
      });
    }, 500);
  });
};
