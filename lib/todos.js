export function countRemaining(todos) {
  return todos.filter((todo) => !todo.done).length
}

export function isValidTodoText(text) {
  const trimmed = text.trim()
  return trimmed.length > 0 && trimmed.length <= 50
}
export function countDone(todos) {
  return todos.filter((todo) => todo.done).length
}

// lib/todos.js（変更部分）
export function createTodo(text, { dueDate = '' } = {}) {
  return { id: crypto.randomUUID(), text, done: false, dueDate }
}

export function addTodo(todos, text, options) {
  return [...todos, createTodo(text, options)]
}

export function toggleTodo(todos, id) {
  return todos.map((todo) => (todo.id === id ? { ...todo, done: !todo.done } : todo))
}

export function deleteTodo(todos, id) {
  return todos.filter((todo) => todo.id !== id)
}

export function filterTodos(todos, filter) {
  if (filter === 'active') return todos.filter((todo) => !todo.done)
  if (filter === 'done') return todos.filter((todo) => todo.done)
  return todos
}

export function clearDone(todos) {
  return todos.filter((todo) => !todo.done)
}

export function editTodo(todos, id, text) {
  const trimmed = text.trim()
  if (trimmed === '') return todos
  return todos.map((todo) => (todo.id === id ? { ...todo, text: trimmed } : todo))
}

export function sortTodos(todos, order) {
  if (order === 'undone-first') return todos.toSorted((a, b) => Number(a.done) - Number(b.done))
  return todos
}

// lib/todos.js（ファイルの最後に追加）
// Date を 'YYYY-MM-DD' の文字列にする（<input type="date"> の値と同じ形）
export function toDateString(date) {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

// 未完了で、期限が今日より前なら true
export function isOverdue(todo, today = toDateString(new Date())) {
  if (todo.done || !todo.dueDate) return false
  return todo.dueDate < today
}
