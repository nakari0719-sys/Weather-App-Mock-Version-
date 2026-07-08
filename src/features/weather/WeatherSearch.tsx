import { useState } from 'react'
import type { FormEvent } from 'react'

type WeatherSearchProps = {
  isLoading: boolean
  onSearch: (cityName: string) => void
}

export function WeatherSearch({ isLoading, onSearch }: WeatherSearchProps) {
  const [cityName, setCityName] = useState('')

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    onSearch(cityName)
  }

  return (
    <form
      className="flex w-full flex-col gap-3 sm:flex-row"
      onSubmit={handleSubmit}
    >
      <label className="sr-only" htmlFor="city-name">
        都市名
      </label>
      <input
        id="city-name"
        className="min-h-12 flex-1 rounded-lg border border-slate-300 bg-white px-4 text-base text-slate-900 outline-none transition focus:border-sky-500 focus:ring-4 focus:ring-sky-100"
        type="text"
        placeholder="例: Tokyo, Osaka, Sapporo"
        value={cityName}
        onChange={(event) => setCityName(event.target.value)}
      />
      <button
        className="min-h-12 rounded-lg bg-sky-600 px-6 font-semibold text-white transition hover:bg-sky-700 disabled:cursor-not-allowed disabled:bg-slate-400"
        type="submit"
        disabled={isLoading}
      >
        {isLoading ? '検索中...' : '検索'}
      </button>
    </form>
  )
}
