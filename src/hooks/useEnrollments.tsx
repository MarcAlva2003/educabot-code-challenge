import { useEffect, useState } from "react"
import type { Enrollment } from "../interfaces/enrollment"
import { fetchEnrollments } from '../api/enrollments'

export const useEnrollments = () => {
  const [enrollments, setEnrollments] = useState<Enrollment[]>([])
  const [loading, setLoading] = useState<boolean>(false)
  const [error, setError] = useState<Error | null>(null)
  const [filteredEnrollments, setFilteredEnrollments] = useState<Enrollment[]>([])
  const [statusFilter, setStatusFilter] = useState<string>('all')
  const [textFilter, setTextFilter] = useState<string>('')

  const onStatusFilterChange = (filter: string) => {
    setStatusFilter(filter)
  }

  const onTextFilterChange = (filter: string) => {
    setTextFilter(filter)
  }

  const filterByText = (text: string, result: Enrollment[]): Enrollment[] => {
    return result.filter((e: Enrollment) => e.student_name.toLowerCase().includes(text.toLowerCase()) || e.email.toLowerCase().includes(text.toLowerCase()))
  }

  useEffect(() => {
    let result = enrollments;

    if (statusFilter !== 'all') {
      result = enrollments.filter((e: Enrollment) => e.status === statusFilter)
    }

    if (textFilter) {
      result = filterByText(textFilter, result)
    }

    setFilteredEnrollments(result)
  }, [statusFilter, enrollments, textFilter]);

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

  return {
    enrollments,
    loading,
    error,
    filteredEnrollments,
    statusFilter,
    textFilter,
    onStatusFilterChange,
    onTextFilterChange,
    addEnrollment,
    confirmEnrollment,
  }
}