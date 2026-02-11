"use client"

import { useState, useEffect } from "react"

export default function HomeworkPage() {
  const [homework, setHomework] = useState([])

  useEffect(() => {
    fetch("/api/homework")
      .then(res => res.json())
      .then(data => setHomework(data))
  }, [])

  return (
    <div>
      <h1>Homework</h1>
      <ul>
        {homework.map((hw: any) => (
          <li key={hw.id}>{hw.title} - {hw.subject}</li>
        ))}
      </ul>
    </div>
  )
}
