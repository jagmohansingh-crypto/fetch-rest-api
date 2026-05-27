const axios = require("axios");

// Serverless function that fetches device data from restful-api.dev
// Returns object data to be consumed by the CMS module
exports.main = async (context = {}) => {
  try {
    // Fetch the list of objects from the new REST API
     // Fetch the list of objects from the new REST API
      // Fetch the list of objects from the new REST API
       // Fetch the list of objects from the new REST API
    const response = await axios.get("https://api.restful-api.dev/objects", {
      headers: { "Content-Type": "application/json" },
      timeout: 5000,
    });

    const deviceData = response.data; // Returns an array: [{ id, name, data: {...} }, ...]

    // Log the total count and the first item's name to the HubSpot execution logs
    if (deviceData && deviceData.length > 0) {
      console.log(
        `Successfully fetched ${deviceData.length} objects. First item: ${deviceData[0].name}`,
      );
    } else {
      console.log("Fetched data successfully, but the array is empty.");
    }

    return {
      statusCode: 200,
      // You can return the whole array, or just return body: JSON.stringify(deviceData)
      // depending on how your frontend React/HubSpot module expects to parse it.
      body: deviceData,
      headers: {
        "Content-Type": "application/json",
      },
    };
  } catch (error) {
    if (error.response) {
      console.error(`Error fetching data from API (Status ${error.response.status}):`, error.response.data);
    } else {
      console.error("Error fetching data from API:", error && error.message);
    }

    return {
      statusCode: 500,
      body: { error: "Failed to fetch data" },
      headers: {
        "Content-Type": "application/json",
      },
    };
  }
};
