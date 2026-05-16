//format price in Indian style: ₹42,00,000
export function formatPrice(price) {
  if (!price && price !== 0) return 'Price on Request'
  const num = Number(price)
  if (isNaN(num)) return 'Price on Request'
  return '₹ ' + num.toLocaleString('en-IN')
}

//truncate long text
export function truncate(text, maxLength = 60) {
  if (!text) return ''
  return text.length > maxLength ? text.slice(0, maxLength) + '...' : text
}

//get initials from name for avatar
export function getInitials(name) {
  if (!name) return 'U'
  return name
    .split(' ')
    .map(word => word[0])
    .join('')
    .toUpperCase()
    .slice(0, 2)
}

//validate form fields
export function validateAdForm(fields) {
  const errors = {}
  if (!fields.title?.trim()) errors.title = 'Title is required.'
  if (!fields.category) errors.category = 'Please select a category.'
  if (!fields.price || Number(fields.price) <= 0) errors.price = 'Enter a valid price.'
  if (!fields.description?.trim()) errors.description = 'Description is required.'
  if (!fields.location?.trim()) errors.location = 'Location is required.'
  return errors
}

//validate login fields
export function validateLoginForm(fields) {
  const errors = {}
  if (!fields.email?.trim()) errors.email = 'Email is required.'
  else if (!/\S+@\S+\.\S+/.test(fields.email)) errors.email = 'Enter a valid email.'
  if (!fields.password) errors.password = 'Password is required.'
  else if (fields.password.length < 6) errors.password = 'Password must be at least 6 characters.'
  return errors
}

//validate registration fields
export function validateRegisterForm(fields) {
  const errors = validateLoginForm(fields)
  if (!fields.displayName?.trim()) errors.displayName = 'Name is required.'
  if (fields.password !== fields.confirmPassword) errors.confirmPassword = 'Passwords do not match.'
  return errors
}
