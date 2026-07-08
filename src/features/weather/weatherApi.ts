import { cityAliases, mockWeatherList } from './mockWeatherData'
import type { Weather } from './weatherSchema'
import { validateCityName } from './weatherValidation'

export async function fetchCurrentWeather(cityName: string): Promise<Weather> {
  const validCityName = validateCityName(cityName)
  const normalizedCityName = validCityName.toLowerCase()
  const searchKey = cityAliases[normalizedCityName] ?? normalizedCityName

  await wait(600)

  const weather = mockWeatherList.find(
    (item) => item.city.toLowerCase() === searchKey,
  )

  if (!weather) {
    throw new Error(
      'モックデータにない都市です。Tokyo、Osaka、Sapporo、London、New Yorkを試してください。',
    )
  }

  return weather
}

function wait(milliseconds: number) {
  return new Promise((resolve) => window.setTimeout(resolve, milliseconds))
}
