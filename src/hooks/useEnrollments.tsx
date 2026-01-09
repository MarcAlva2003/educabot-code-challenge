import { useEffect, useState } from "react"
import type { Enrollment } from "../interfaces/enrollment"
import { fetchEnrollments } from '../api/enrollments'

export const useEnrollments = () => {
  const [enrollments, setEnrollments] = useState<Enrollment[]>([])
  const [loading, setLoading] = useState<boolean>(false)
  const [error, setError] = useState<Error | null>(null)
  const [filteredEnrollments, setFilteredEnrollments] = useState<Enrollment[]>([])
  const [statusFilter, setStatusFilter] = useState<string>('all')

  useEffect(() => {
    let result = enrollments

    if (statusFilter !== 'all') {
      result = enrollments.filter((e: Enrollment) => e.status === statusFilter)
    }

    setFilteredEnrollments(result)
  }, [statusFilter, enrollments])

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
    const index = enrollments.findIndex((e: Enrollment) => e.id === id)
    if (index === -1) return

    enrollments[index].status = 'confirmed'
    setEnrollments(enrollments)
  }

  return {
    enrollments,
    loading,
    error,
    filteredEnrollments,
    statusFilter,
    setStatusFilter,
    addEnrollment,
    confirmEnrollment,
  }
}