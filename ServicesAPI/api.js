

export async function getingData(latitude , longitude) {

        const params = {
            params: {
            latitude,
            longitude,
            current: [
                "temperature_2m",
                "relative_humidity_2m",
                "wind_speed_10m",
                "apparent_temperature",
                "is_day",
                "precipitation"
            ].join(","),
            timezone: "auto",
            temperature_unit: "celsius",
            wind_speed_unit: "kmh"
        }
        }
        
       const response = await axios.get("https://api.open-meteo.com/v1/forecast/",params);
       return response.data;
    

}


