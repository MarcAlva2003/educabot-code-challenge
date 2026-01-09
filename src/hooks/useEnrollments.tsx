import { useEffect, useMemo, useState } from "react"
import type { Enrollment } from "../interfaces/enrollment"
import { fetchEnrollments } from '../api/enrollments'

export const useEnrollments = () => {
  const [enrollments, setEnrollments] = useState<Enrollment[]>([])
  const [loading, setLoading] = useState<boolean>(false)
  const [error, setError] = useState<Error | null>(null)
  const [statusFilter, setStatusFilter] = useState<string>('all')
  const [textFilter, setTextFilter] = useState<string>('')

  const onStatusFilterChange = (filter: string) => {
    setStatusFilter(filter)
  }

  const onTextFilterChange = (filter: string) => {
    setTextFilter(filter)
  }

  useEffect(() => {
    setLoading(true)
    fetchEnrollments()
      .then((data: Enrollment[]) => setEnrollments(data))
      .catch((err: Error) => setError(err))
      .finally(() => setLoading(false))
  }, [])

  const addEnrollment = (enrollment: Enrollment) => {
    setEnrollments(prev => [...prev, enrollment])
  }

  const confirmEnrollment = (id: string) => {
    setEnrollments(prev =>
      prev.map(enrollment =>
        enrollment.id === id
          ? { ...enrollment, status: 'confirmed' }
          : enrollment
      )
    )
  }

  const filteredEnrollments = useMemo(() => {
    return enrollments.filter((enrollment) => {
      const matchesStatus = statusFilter === 'all' || enrollment.status === statusFilter
      const lowerText = textFilter.toLowerCase()
      const matchesText = enrollment.student_name.toLowerCase().includes(lowerText) ||
        enrollment.email.toLowerCase().includes(lowerText)

      return matchesStatus && matchesText
    })
  }, [enrollments, statusFilter, textFilter])

  return {
    filteredEnrollments,
    loading,
    error,
    statusFilter,
    textFilter,
    onStatusFilterChange,
    onTextFilterChange,
    addEnrollment,
    confirmEnrollment,
  }
}