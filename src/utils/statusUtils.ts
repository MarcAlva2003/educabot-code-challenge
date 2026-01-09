import type { ChipColors } from '../interfaces/components'
import type { EnrollmentStatus } from '../interfaces/enrollment'

export const getStatusColor = (status: EnrollmentStatus): ChipColors => {
  switch (status) {
    case 'confirmed':
      return 'success'
    case 'pending':
      return 'warning'
    case 'cancelled':
      return 'error'
    default:
      return 'default'
  }
}
