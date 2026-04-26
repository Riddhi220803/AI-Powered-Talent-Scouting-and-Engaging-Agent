import { useState } from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { Briefcase, PlusCircle } from 'lucide-react'
import { useJobs } from '../context/JobsContext'

const initialForm = {
  title: '',
  company: '',
  location: '',
  preferredLocation: '',
  requiredYears: 2,
  remote: false,
  skillsText: '',
  description: '',
}

const NewJob = () => {
  const [form, setForm] = useState(initialForm)
  const [message, setMessage] = useState('')
  const [saving, setSaving] = useState(false)
  const { addJob } = useJobs()
  const navigate = useNavigate()

  const onChange = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSaving(true)
    setMessage('')

    const extractedSkills = form.skillsText
      .split(',')
      .map((skill) => skill.trim())
      .filter(Boolean)

    if (extractedSkills.length === 0) {
      setMessage('Please add at least one skill.')
      setSaving(false)
      return
    }

    try {
      const job = await addJob({
        title: form.title.trim(),
        company: form.company.trim(),
        location: form.location.trim(),
        preferredLocation: form.preferredLocation.trim() || form.location.trim(),
        description: form.description.trim(),
        extractedSkills,
        requiredYears: Number(form.requiredYears),
        remote: form.remote,
      })

      setMessage('New job added successfully.')
      setForm(initialForm)

      setTimeout(() => {
        navigate('/discover', { state: { selectedJD: job } })
      }, 500)
    } catch (err) {
      setMessage(err.message || 'Unable to create job')
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="min-h-screen pt-24 px-4">
      <div className="max-w-3xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }}>
          <div className="glass-card p-8">
            <div className="mb-8 text-center">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-indigo-500 to-cyan-500 mx-auto flex items-center justify-center mb-4">
                <Briefcase className="w-7 h-7 text-white" />
              </div>
              <h1 className="text-3xl font-bold mb-2">Add New Job</h1>
              <p className="text-slate-400">Create a new role for candidate discovery and outreach.</p>
            </div>

            <form className="space-y-4" onSubmit={handleSubmit}>
              <input
                className="input-field"
                placeholder="Job Title"
                value={form.title}
                onChange={(e) => onChange('title', e.target.value)}
                required
              />
              <input
                className="input-field"
                placeholder="Company"
                value={form.company}
                onChange={(e) => onChange('company', e.target.value)}
                required
              />
              <input
                className="input-field"
                placeholder="Location (e.g. Austin, TX)"
                value={form.location}
                onChange={(e) => onChange('location', e.target.value)}
                required
              />
              <input
                className="input-field"
                placeholder="Preferred Location (optional)"
                value={form.preferredLocation}
                onChange={(e) => onChange('preferredLocation', e.target.value)}
              />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  className="input-field"
                  type="number"
                  min="0"
                  max="30"
                  placeholder="Required Years Experience"
                  value={form.requiredYears}
                  onChange={(e) => onChange('requiredYears', e.target.value)}
                  required
                />
                <label className="flex items-center gap-3 px-4 rounded-xl border border-slate-700/70 bg-slate-900/40">
                  <input
                    type="checkbox"
                    checked={form.remote}
                    onChange={(e) => onChange('remote', e.target.checked)}
                    className="accent-indigo-500"
                  />
                  <span className="text-slate-300">Remote Allowed</span>
                </label>
              </div>
              <input
                className="input-field"
                placeholder="Skills (comma separated)"
                value={form.skillsText}
                onChange={(e) => onChange('skillsText', e.target.value)}
                required
              />
              <textarea
                className="input-field min-h-[160px]"
                placeholder="Job Description"
                value={form.description}
                onChange={(e) => onChange('description', e.target.value)}
                required
              />

              <button type="submit" className="btn-primary w-full flex items-center justify-center gap-2" disabled={saving}>
                <PlusCircle className="w-5 h-5" />
                {saving ? 'Saving...' : 'Create Job'}
              </button>
            </form>

            {message && <p className="text-sm text-center text-slate-300 mt-4">{message}</p>}
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default NewJob
