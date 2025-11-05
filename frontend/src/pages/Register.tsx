import { useState } from 'react'
import axios from 'axios'

export default function Register() {
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    specializations: [] as string[], // Multi Select
    experienceYears: 0,
    degrees: '',
    technologies: [] as string[],
    notes: '',
    consentStats: false,
    consentContact: false,
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    await axios.post('/api/register', formData)
    alert('Registration submitted successfully!')
    window.location.href = '/'
  }

  const updateMulti = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const values = Array.from(e.target.selectedOptions, o => o.value)
    setFormData(s => ({...s, specializations: values}))
  }

  return (
    <div className="container">
      <div className="card">
        <h2>Registration Form</h2>
        <form onSubmit={handleSubmit}>
          <label>Full Name</label>
          <input required onChange={e => setFormData(s => ({...s, fullName: e.target.value}))} />

          <label>Phone</label>
          <input required onChange={e => setFormData(s => ({...s, phone: e.target.value}))} />

          <label>Email</label>
          <input type="email" required onChange={e => setFormData(s => ({...s, email: e.target.value}))} />

          <label>Area of Specialization (can select more than one — Multi Select)</label>
          <select multiple size={8} onChange={updateMulti}>
            <option>Backend</option>
            <option>Frontend</option>
            <option>Full-Stack</option>
            <option>Mobile</option>
            <option>Data Science</option>
            <option>ML/MLOps</option>
            <option>DevOps</option>
            <option>Cyber Security</option>
            <option>Embedded / RT</option>
            <option>Software R&D</option>
            <option>Automation</option>
            <option>QA</option>
            <option>Architect</option>
            <option>Head of Engineering</option>
            <option>CTO</option>
            <option>VP R&D</option>
            <option>CEO</option>
          </select>

          <label>Years of Experience</label>
          <input type="number" min={0} onChange={e => setFormData(s => ({...s, experienceYears: Number(e.target.value)}))} />

          <label>Degrees</label>
          <input onChange={e => setFormData(s => ({...s, degrees: e.target.value}))} />

          <label>Technologies (comma separated)</label>
          <input onChange={e => setFormData(s => ({...s, technologies: e.target.value.split(',').map(v => v.trim()).filter(Boolean)}))} />

          <label>Notes</label>
          <textarea rows={3} onChange={e => setFormData(s => ({...s, notes: e.target.value}))} />

          <label>
            <input type="checkbox" onChange={e => setFormData(s => ({...s, consentStats: e.target.checked}))} /> I agree my data will be used for statistical and community purposes.
          </label>

          <label>
            <input type="checkbox" onChange={e => setFormData(s => ({...s, consentContact: e.target.checked}))} /> I agree to be contacted for updates and job opportunities.
          </label>

          <button className="primary" type="submit" style={{marginTop:12}}>Submit</button>
        </form>
      </div>
    </div>
  )
}
