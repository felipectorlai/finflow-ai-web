import { useEffect, useState } from 'react'
import { API_URL, checkApi } from '../lib/api.ts'

type Status = 'verificando' | 'online' | 'offline'

function Home() {
  const [status, setStatus] = useState<Status>('verificando')

  useEffect(() => {
    checkApi().then((ok) => setStatus(ok ? 'online' : 'offline'))
  }, [])

  return (
    <main className="container">
      <h1>Finflow</h1>
      <p>Controle financeiro pessoal.</p>
      <p className="status">
        API ({API_URL}): <strong className={status}>{status}</strong>
      </p>
    </main>
  )
}

export default Home
