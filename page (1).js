
'use client'
import { useState } from 'react'

export default function Dashboard(){
  const [topic,setTopic]=useState('')
  const [content,setContent]=useState('')

  async function generate(){
    const res = await fetch('/api/generate',{
      method:'POST',
      body:JSON.stringify({topic})
    })
    const data = await res.json()
    setContent(data.content)
  }

  async function pay(){
    await fetch('/api/pay',{
      method:'POST',
      body:JSON.stringify({amount:5})
    })
    alert('Credits added')
  }

  return (
    <div>
      <h1>Dashboard</h1>
      <input placeholder="Topic" onChange={e=>setTopic(e.target.value)} />
      <button onClick={generate}>Generate Ebook</button>
      <button onClick={pay}>Buy Credits</button>
      <textarea value={content} onChange={e=>setContent(e.target.value)} />
    </div>
  )
}
