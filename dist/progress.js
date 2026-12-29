const originalIDs = [["coffee-seed","coffee-natural","coffee-bag"],["rum-molasses","rum-distillation","rum-agricole"],["whisky-single","whisky-malt","whisky-blend"],["wine-chablis","wine-label","wine-shop"]];
const progressKey = 'curio.completed.v1'
function readIDs(key) {
  try {
    const values = JSON.parse(localStorage.getItem(key) || '[]')
    return Array.isArray(values) ? values : []
  } catch { return [] }
}
function restore() {
  const ids = new Set(readIDs(progressKey))
  for (const k of readIDs('curio1')) if(Number.isInteger(k)) ids.add(originalIDs[3][k])
  for (const pair of readIDs('curioExtra')) {
    if(!/^[0-2]-[0-2]$/.test(pair)) continue
    const [i,j] = pair.split('-')
    ids.add(originalIDs[i][j])
  }
  ids.delete(undefined)
  return ids
}
const completed = restore()
const total = () => lessons.filter(l => completed.has(l.id)).length
function saveProgress() {
  for (const id of readIDs(progressKey)) completed.add(id)
  try { localStorage.setItem(progressKey,JSON.stringify([...completed])); return true }
  catch { return false }
}
if(completed.size) saveProgress()
window.addEventListener('storage', event => {
  if(event.key === progressKey) {
    for(const id of restore()) completed.add(id)
    score.innerText='✧ '+total()*10+' XP　收藏册 ↗'
  }
})
