import { WeatherCard } from './WeatherCard'
import { WeatherSearch } from './WeatherSearch'
import { useWeather } from './useWeather'

export function WeatherApp() {
  const { weather, isLoading, errorMessage, searchWeather } = useWeather()

  return (
    <main className="min-h-screen bg-gradient-to-b from-sky-100 via-white to-emerald-50 px-4 py-10">
      <div className="mx-auto flex w-full max-w-3xl flex-col gap-6">
        <header>
          <p className="text-sm font-semibold uppercase tracking-wide text-sky-700">
            Mock Weather
          </p>
          <h1 className="mt-2 text-4xl font-bold text-slate-950 sm:text-5xl">
            天気アプリ
          </h1>
          <p className="mt-3 text-slate-600">
            都市名を入力して、モックデータの現在の天気を確認できます。
          </p>
        </header>

        <WeatherSearch isLoading={isLoading} onSearch={searchWeather} />

        {isLoading && (
          <div className="rounded-lg border border-sky-200 bg-sky-50 p-4 text-sky-800">
            天気情報を読み込んでいます...
          </div>
        )}

        {errorMessage && (
          <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-red-700">
            {errorMessage}
          </div>
        )}

        {weather && !isLoading && <WeatherCard weather={weather} />}
      </div>
    </main>
  )
}
