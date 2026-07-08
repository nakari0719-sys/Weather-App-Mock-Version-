import { useState } from 'react'
import { fetchCurrentWeather } from './weatherApi'
import type { Weather } from './weatherSchema'

export function useWeather() {
  const [weather, setWeather] = useState<Weather | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')

  async function searchWeather(cityName: string) {
    setIsLoading(true)
    setErrorMessage('')

    try {
      const currentWeather = await fetchCurrentWeather(cityName)
      setWeather(currentWeather)
    } catch (error) {
      setWeather(null)
      setErrorMessage(
        error instanceof Error
          ? error.message
          : '予期しないエラーが発生しました。',
      )
    } finally {
      setIsLoading(false)
    }
  }

  return {
    weather,
    isLoading,
    errorMessage,
    searchWeather,
  }
}
