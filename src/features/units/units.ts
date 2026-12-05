// The database keeps °C and cm. Imperial is a view: values convert when shown and when typed.

export type Units = 'metric' | 'imperial'

const CM_PER_INCH = 2.54

export const tempUnit = (u: Units) => (u === 'imperial' ? '°F' : '°C')
export const lengthUnit = (u: Units) => (u === 'imperial' ? 'in' : 'cm')

/** °C to the user's unit. A whole °F is finer than a whole °C, so °C → °F → °C round-trips. */
export const showTemp = (c: number, u: Units) =>
  u === 'imperial' ? Math.round((c * 9) / 5 + 32) : c
export const readTemp = (value: number, u: Units) =>
  u === 'imperial' ? Math.round(((value - 32) * 5) / 9) : value

/** cm to the user's unit. An inch is coarser than a cm, so forms convert only what's typed. */
export const showLength = (cm: number, u: Units) =>
  u === 'imperial' ? Math.round(cm / CM_PER_INCH) : cm
export const readLength = (value: number, u: Units) =>
  u === 'imperial' ? Math.round(value * CM_PER_INCH) : value

/** "18–21 °C" or "64–70 °F". */
export const tempRange = (min: number, max: number, u: Units) =>
  `${showTemp(min, u)}–${showTemp(max, u)} ${tempUnit(u)}`

/** "92 cm" or "36 in". */
export const length = (cm: number, u: Units) => `${showLength(cm, u)} ${lengthUnit(u)}`

/** "20–30 cm" or "8–12 in". */
export const lengthRange = (min: number, max: number, u: Units) =>
  `${showLength(min, u)}–${showLength(max, u)} ${lengthUnit(u)}`

/** "+4 cm" or "−2 in", for growth between progress updates. */
export const lengthChange = (cm: number, u: Units) => {
  const n = showLength(cm, u)
  return `${n > 0 ? '+' : n < 0 ? '−' : ''}${Math.abs(n)} ${lengthUnit(u)}`
}
