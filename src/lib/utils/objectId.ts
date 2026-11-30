const ids = new WeakMap<object, number>()
let nextId = 1

/** Stable numeric id per object instance (e.g. a React `key` that changes when the object changes). */
export function objectId(value: object): number {
  let id = ids.get(value)
  if (id === undefined) {
    id = nextId++
    ids.set(value, id)
  }
  return id
}
