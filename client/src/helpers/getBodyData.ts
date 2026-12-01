
export const getBodyData = <T>(body: T | null, contentType: string) => {
  if (!body) return undefined;
  return contentType === 'application/json' ? JSON.stringify(body) : (body as BodyInit)
}





