import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { sampleJobDescriptions } from '../data/sampleData'
import { requestJson } from '../utils/api'

const JobsContext = createContext(null)

export const JobsProvider = ({ children }) => {
  const [dbJobs, setDbJobs] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        setError('')
        const data = await requestJson('/jobs')
        setDbJobs(Array.isArray(data) ? data : [])
      } catch (err) {
        setError(err.message || 'Unable to load jobs')
      } finally {
        setLoading(false)
      }
    }

    fetchJobs()
  }, [])

  const normalizedDbJobs = useMemo(
    () =>
      dbJobs.map((job) => ({
        ...job,
        id: job._id,
      })),
    [dbJobs],
  )

  const getJobKey = (job) =>
    `${String(job.title || '').trim().toLowerCase()}::${String(job.company || '').trim().toLowerCase()}`

  const jobs = useMemo(
    () => {
      const merged = [...normalizedDbJobs, ...sampleJobDescriptions]
      const seen = new Set()
      return merged.filter((job) => {
        const key = getJobKey(job)
        if (seen.has(key)) return false
        seen.add(key)
        return true
      })
    },
    [normalizedDbJobs],
  )

  const addJob = async (jobInput) => {
    const data = await requestJson('/jobs', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(jobInput),
    })

    const nextJob = {
      ...data,
      id: data._id,
    }
    setDbJobs((prev) => [data, ...prev])
    return nextJob
  }

  const value = useMemo(
    () => ({
      jobs,
      addJob,
      loading,
      error,
    }),
    [jobs, loading, error],
  )

  return <JobsContext.Provider value={value}>{children}</JobsContext.Provider>
}

export const useJobs = () => {
  const context = useContext(JobsContext)
  if (!context) {
    throw new Error('useJobs must be used inside JobsProvider')
  }
  return context
}
