export async function fetchJson(url, { validate, ...options } = {}) {
  const response = await fetch(url, options)

  if (!response.ok) {
    throw new Error(`Request failed with HTTP ${response.status}`)
  }

  const data = await response.json()
  if (validate && !validate(data)) {
    throw new TypeError('The response did not match the expected data')
  }

  return data
}
