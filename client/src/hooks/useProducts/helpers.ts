
export const setUrlForProducts = (cursor: number, search: string) => {
  let link = `?cursor=${cursor}`
  if (search.trim()) link += `&text=${search}`
  history.replaceState(null, '', link)
}
