export function validateCityName(cityName: string) {
  const trimmedCityName = cityName.trim()

  if (!trimmedCityName) {
    throw new Error('都市名を入力してください。')
  }

  if (trimmedCityName.length < 2) {
    throw new Error('都市名は2文字以上で入力してください。')
  }

  return trimmedCityName
}
