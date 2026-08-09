import React from 'react'

export default function CardBuilder({ name, setName, role, setRole }) {
  return (
    <div className="card-builder">
      <div className="input-group">
        <label htmlFor="name">Your Name</label>
        <input 
          type="text" 
          id="name" 
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="e.g. Satoshi Nakamoto"
          maxLength={20}
        />
      </div>

      <div className="input-group">
        <label htmlFor="role">Your Stack / Role</label>
        <input 
          type="text" 
          id="role" 
          value={role}
          onChange={(e) => setRole(e.target.value)}
          placeholder="e.g. Next.js, Solana, Design"
          maxLength={30}
        />
      </div>
    </div>
  )
}
