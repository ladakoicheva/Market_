export const getOnlyExtention = (fullEx: string | null) => {
  if(!fullEx) return null
  return fullEx.split('/')[1]
}