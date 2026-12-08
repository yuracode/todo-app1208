// components/TodoItem.js
'use client'

import { isOverdue } from '@/lib/todos'
import { useState } from 'react'

export default function TodoItem({ todo, onToggle, onDelete, onEdit }) {
  const [editing, setEditing] = useState(false)
  const [draft, setDraft] = useState(todo.text)

  function startEdit() {
    setDraft(todo.text)
    setEditing(true)
  }

  function finishEdit() {
    onEdit(todo.id, draft)
    setEditing(false)
  }

  function handleKeyDown(e) {
    if (e.key === 'Enter') finishEdit()
    if (e.key === 'Escape') setEditing(false)
  }

  return (
    <li>
      <label
        style={{
          textDecoration: todo.done ? 'line-through' : 'none',
          color: isOverdue(todo) ? 'red' : 'inherit',
        }}
      >
        <input type="checkbox" checked={todo.done} onChange={() => onToggle(todo.id)} />
        {todo.text}
      </label>
      {todo.dueDate && <span>（期限：{todo.dueDate}）</span>}
      <button onClick={() => onDelete(todo.id)} aria-label={`${todo.text}を削除`}>
        削除
      </button>
    </li>
  )
}
