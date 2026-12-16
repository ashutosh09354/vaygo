export const emptyCard = () => ({number: '', name: '', expiry: '', cvv: ''})

export function formatCardNumber(value) {
  return value.replace(/\D/g, '').slice(0, 19).replace(/(.{4})/g, '$1 ').trim()
}

export function formatCardExpiry(value) {
  const digits = value.replace(/\D/g, '').slice(0, 4)
  return digits.length > 2 ? `${digits.slice(0, 2)}/${digits.slice(2)}` : digits
}

export function validateCard(card, now = new Date()) {
  const number = card.number.replace(/\s/g, '')
  // Presentation checkout checks the format only; it does not verify a real card.
  if (!/^\d{13,19}$/.test(number)) {
    return {field: 'number', message: 'Enter a card number with 13 to 19 digits.'}
  }
  if (card.name.trim().length < 2 || card.name.trim().length > 80) {
    return {field: 'name', message: 'Enter the cardholder name as shown on the card.'}
  }
  const match = /^(0[1-9]|1[0-2])\/(\d{2})$/.exec(card.expiry)
  if (!match) return {field: 'expiry', message: 'Enter a valid expiry date in MM/YY format.'}
  const month = Number(match[1]), year = 2000 + Number(match[2])
  if (year < now.getFullYear() || (year === now.getFullYear() && month < now.getMonth() + 1)) {
    return {field: 'expiry', message: 'This card has expired. Use a different card.'}
  }
  if (!/^\d{3,4}$/.test(card.cvv)) return {field: 'cvv', message: 'Enter the 3 or 4 digit security code.'}
  return null
}
