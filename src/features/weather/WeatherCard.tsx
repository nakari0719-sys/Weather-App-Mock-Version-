import type { Weather } from './weatherSchema'

type WeatherCardProps = {
  weather: Weather
}

export function WeatherCard({ weather }: WeatherCardProps) {
  return (
    <section className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-medium text-slate-500">
            {weather.country} / {weather.localtime}
          </p>
          <h2 className="mt-1 text-3xl font-bold text-slate-950">
            {weather.city}
          </h2>
          <p className="mt-2 text-lg text-slate-700">{weather.conditionText}</p>
        </div>

        <div className="flex items-center gap-3">
          <span aria-label={weather.conditionText} className="text-6xl">
            {weather.conditionIcon}
          </span>
          <p className="text-5xl font-bold text-sky-700">
            {Math.round(weather.temperatureCelsius)}
            <span className="text-2xl">°C</span>
          </p>
        </div>
      </div>

      <dl className="mt-6 grid gap-3 sm:grid-cols-3">
        <WeatherValue label="気温" value={`${weather.temperatureCelsius}°C`} />
        <WeatherValue label="湿度" value={`${weather.humidity}%`} />
        <WeatherValue label="風速" value={`${weather.windKph} km/h`} />
      </dl>
    </section>
  )
}

type WeatherValueProps = {
  label: string
  value: string
}

function WeatherValue({ label, value }: WeatherValueProps) {
  return (
    <div className="rounded-lg bg-slate-100 p-4">
      <dt className="text-sm font-medium text-slate-500">{label}</dt>
      <dd className="mt-1 text-xl font-semibold text-slate-950">{value}</dd>
    </div>
  )
}
