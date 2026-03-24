import { motion, AnimatePresence } from "framer-motion";

interface WeatherWidgetProps {
  temp: number | null;
  condition: string;
  windSpeed: number | null;
  humidity: number | null;
  weatherId: number | null;
}

interface Alert {
  icon: string;
  message: string;
  cta: string;
  color: string;
  bg: string;
  border: string;
}

function getAlerts(
  temp: number | null,
  windSpeed: number | null,
  weatherId: number | null
): Alert[] {
  const alerts: Alert[] = [];
  if (windSpeed !== null && windSpeed > 15) {
    alerts.push({
      icon: "⚠️",
      message: "High Wind Warning – Loose tiles can cause sudden damage",
      cta: "Call Now",
      color: "text-orange-400",
      bg: "bg-orange-500/10",
      border: "border-orange-500/30",
    });
  }
  if (weatherId !== null) {
    const group = Math.floor(weatherId / 100);
    if (group === 2 || group === 3 || group === 5) {
      alerts.push({
        icon: "🌧️",
        message: "Active Monsoon – Emergency leak response available 24/7",
        cta: "Priority Response",
        color: "text-blue-400",
        bg: "bg-blue-500/10",
        border: "border-blue-500/30",
      });
    }
  }
  if (temp !== null && temp > 100) {
    alerts.push({
      icon: "☀️",
      message: "Extreme Heat Alert – Free cool roof energy assessment",
      cta: "Book Free Assessment",
      color: "text-amber-400",
      bg: "bg-amber-500/10",
      border: "border-amber-500/30",
    });
  }
  return alerts;
}

function getConditionLabel(condition: string, weatherId: number | null): string {
  if (!condition) return "Clear";
  const group = weatherId ? Math.floor(weatherId / 100) : 0;
  if (group === 8) {
    return weatherId === 800 ? "Clear" : "Cloudy";
  }
  if (group === 2) return "Thunderstorm";
  if (group === 3 || group === 5) return "Rain";
  if (group === 6) return "Snow";
  if (group === 7) return "Foggy";
  return condition.charAt(0).toUpperCase() + condition.slice(1);
}

function WeatherIcon({ weatherId }: { weatherId: number | null }) {
  if (!weatherId) return <span className="text-2xl">🌡️</span>;
  const group = Math.floor(weatherId / 100);
  if (group === 2) return <span className="text-2xl">⛈️</span>;
  if (group === 3 || group === 5) return <span className="text-2xl">🌧️</span>;
  if (group === 6) return <span className="text-2xl">❄️</span>;
  if (group === 7) return <span className="text-2xl">🌫️</span>;
  if (group === 8) return weatherId === 800 ? <span className="text-2xl">☀️</span> : <span className="text-2xl">⛅</span>;
  return <span className="text-2xl">🌡️</span>;
}

export function WeatherWidget({ temp, condition, windSpeed, humidity, weatherId }: WeatherWidgetProps) {
  const alerts = getAlerts(temp, windSpeed, weatherId);
  const hasData = temp !== null;

  return (
    <div className="space-y-3">
      {/* Alerts */}
      <AnimatePresence>
        {alerts.map((alert) => (
          <motion.div
            key={alert.message}
            initial={{ opacity: 0, y: -10, height: 0 }}
            animate={{ opacity: 1, y: 0, height: "auto" }}
            exit={{ opacity: 0, y: -10, height: 0 }}
            transition={{ duration: 0.3 }}
            className={`rounded-2xl border px-4 py-3 flex items-center justify-between gap-3 ${alert.bg} ${alert.border}`}
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="text-lg flex-shrink-0">{alert.icon}</span>
              <span className={`text-sm font-medium ${alert.color} leading-tight`}>{alert.message}</span>
            </div>
            <a
              href="#contact"
              className={`text-xs font-bold px-3 py-1.5 rounded-xl border ${alert.border} ${alert.color} hover:opacity-80 transition-opacity flex-shrink-0 min-h-[32px] flex items-center whitespace-nowrap`}
            >
              {alert.cta}
            </a>
          </motion.div>
        ))}
      </AnimatePresence>

      {/* Weather widget */}
      <div className="glass-card p-5">
        <div className="flex items-center justify-between mb-4">
          <div>
            <p className="text-xs text-gray-500 uppercase tracking-wider font-medium">Scottsdale, AZ</p>
            <p className="text-xs text-gray-600">Live conditions</p>
          </div>
          <div className="text-xs px-2 py-1 rounded-full bg-[#B87333]/15 text-[#B87333] border border-[#B87333]/20 font-medium">
            Live
          </div>
        </div>

        {hasData ? (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="text-center">
              <WeatherIcon weatherId={weatherId} />
              <p className="text-2xl font-bold text-white mt-1">{Math.round(temp!)}°F</p>
              <p className="text-xs text-gray-400 mt-0.5">Temperature</p>
            </div>
            <div className="text-center">
              <span className="text-2xl">🌤️</span>
              <p className="text-sm font-semibold text-white mt-1 capitalize">{getConditionLabel(condition, weatherId)}</p>
              <p className="text-xs text-gray-400 mt-0.5">Condition</p>
            </div>
            <div className="text-center">
              <span className="text-2xl">💧</span>
              <p className="text-2xl font-bold text-white mt-1">{humidity ?? "—"}%</p>
              <p className="text-xs text-gray-400 mt-0.5">Humidity</p>
            </div>
            <div className="text-center">
              <span className="text-2xl">💨</span>
              <p className="text-2xl font-bold text-white mt-1">{windSpeed !== null ? Math.round(windSpeed) : "—"}</p>
              <p className="text-xs text-gray-400 mt-0.5">Wind (mph)</p>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {["Temperature", "Condition", "Humidity", "Wind (mph)"].map((label) => (
              <div key={label} className="text-center">
                <div className="h-8 w-16 bg-[#2F2F31] rounded-lg mx-auto mb-1 animate-pulse" />
                <p className="text-xs text-gray-500">{label}</p>
              </div>
            ))}
          </div>
        )}

        {!hasData && (
          <p className="text-center text-xs text-gray-500 mt-3">
            Add <code className="text-gray-400">VITE_WEATHER_API_KEY</code> to enable live weather data
          </p>
        )}
      </div>
    </div>
  );
}
