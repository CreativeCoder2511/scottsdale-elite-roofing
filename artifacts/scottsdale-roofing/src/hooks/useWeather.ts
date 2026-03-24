import { useState, useEffect, useCallback } from "react";

export type WeatherMode = "sunny" | "storm";

interface WeatherState {
  mode: WeatherMode;
  temp: number | null;
  condition: string;
  windSpeed: number | null;
  humidity: number | null;
  weatherId: number | null;
  loading: boolean;
  error: string | null;
  manualOverride: WeatherMode | null;
}

const SCOTTSDALE_LAT = 33.4942;
const SCOTTSDALE_LON = -111.9261;
const REFRESH_INTERVAL = 10 * 60 * 1000;

function determineMode(data: {
  weatherId: number;
  temp: number;
  windSpeed: number;
}): WeatherMode {
  const { weatherId, windSpeed } = data;
  const stormCodes = [2, 3, 5, 6];
  const cloudyCodes = [8];
  const isStormCode = stormCodes.some((c) => Math.floor(weatherId / 100) === c);
  const isCloud = cloudyCodes.some((c) => Math.floor(weatherId / 100) === c) && weatherId > 801;
  const isWindy = windSpeed > 15;
  if (isStormCode || isWindy || isCloud) return "storm";
  return "sunny";
}

export function useWeather() {
  const [state, setState] = useState<WeatherState>({
    mode: "sunny",
    temp: null,
    condition: "",
    windSpeed: null,
    humidity: null,
    weatherId: null,
    loading: false,
    error: null,
    manualOverride: null,
  });

  const fetchWeather = useCallback(async () => {
    const apiKey = import.meta.env.VITE_WEATHER_API_KEY;
    if (!apiKey) {
      setState((prev) => ({
        ...prev,
        loading: false,
        error: "No API key",
        mode: prev.manualOverride ?? "sunny",
      }));
      return;
    }

    setState((prev) => ({ ...prev, loading: true, error: null }));
    try {
      const url = `https://api.openweathermap.org/data/2.5/weather?lat=${SCOTTSDALE_LAT}&lon=${SCOTTSDALE_LON}&units=imperial&appid=${apiKey}`;
      const res = await fetch(url);
      if (!res.ok) throw new Error(`Weather API error: ${res.status}`);
      const data = await res.json();
      const temp = data.main.temp as number;
      const windSpeed = data.wind.speed as number;
      const humidity = data.main.humidity as number;
      const weatherId = data.weather[0].id as number;
      const condition = data.weather[0].description as string;
      const mode = determineMode({ weatherId, temp, windSpeed });
      setState((prev) => ({
        ...prev,
        loading: false,
        temp,
        windSpeed,
        humidity,
        weatherId,
        condition,
        mode: prev.manualOverride ?? mode,
      }));
    } catch (err) {
      setState((prev) => ({
        ...prev,
        loading: false,
        error: err instanceof Error ? err.message : "Unknown error",
        mode: prev.manualOverride ?? "sunny",
      }));
    }
  }, []);

  useEffect(() => {
    fetchWeather();
    const interval = setInterval(fetchWeather, REFRESH_INTERVAL);
    return () => clearInterval(interval);
  }, [fetchWeather]);

  const setManualOverride = useCallback((override: WeatherMode | null) => {
    setState((prev) => ({
      ...prev,
      manualOverride: override,
      mode: override ?? prev.mode,
    }));
  }, []);

  return { ...state, setManualOverride };
}
