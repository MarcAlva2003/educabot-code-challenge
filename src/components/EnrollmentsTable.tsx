import type { Enrollment, EnrollmentStatus } from '../interfaces/enrollment'

import {
  Box,
  Button,
  Chip,
  CircularProgress,
  Paper,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from '@mui/material'
import { EnrollmentFilters } from './EnrollmentFilters'
import type { ChipColors } from '../interfaces/components'

interface EnrollmentsTableProps {
  data: Enrollment[]
  statusFilter: string
  textFilter: string
  onStatusFilterChange: (filter: string) => void
  onTextFilterChange: (filter: string) => void
  onAction: (id: string) => void
  loading: boolean
}

export const EnrollmentsTable = ({ data, statusFilter, textFilter, onStatusFilterChange, onTextFilterChange, onAction, loading }: EnrollmentsTableProps) => {

  const getStatusColor = (status: EnrollmentStatus): ChipColors => {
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

  return (
    <Stack spacing={2}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Typography variant="h6">Enrollments List</Typography>
        <EnrollmentFilters
          currentStatusFilter={statusFilter}
          currentTextFilter={textFilter}
          onStatusFilterChange={onStatusFilterChange}
          onTextFilterChange={onTextFilterChange}
        />
      </Box>
      {(!data || data.length === 0) && !loading ? (
        <Typography>No enrollments found.</Typography>
      ) : (
        <TableContainer component={Paper}>
          <Table sx={{ minWidth: 650 }} aria-label="enrollments table">
            <TableHead>
              <TableRow>
                <TableCell>Name</TableCell>
                <TableCell>Email</TableCell>
                <TableCell>Workshop</TableCell>
                <TableCell>Status</TableCell>
                <TableCell>Date</TableCell>
                <TableCell>Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {loading ? (
                <TableRow>
                  <TableCell colSpan={6}>
                    <CircularProgress />
                  </TableCell>
                </TableRow>
              ) : (
                data.map((enrollment: Enrollment) => (
                  <TableRow
                    key={enrollment.id}
                    sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
                  >
                    <TableCell component="th" scope="row">
                      {enrollment.student_name}
                    </TableCell>
                    <TableCell>{enrollment.email}</TableCell>
                    <TableCell>{enrollment.workshop}</TableCell>
                    <TableCell>
                      <Chip
                        label={enrollment.status}
                        color={getStatusColor(enrollment.status)}
                        size="small"
                      />
                    </TableCell>
                    <TableCell>{enrollment.created_at.toLocaleDateString()}</TableCell>
                    <TableCell>
                      {enrollment.status === 'pending' && (
                        <Button
                          variant="contained"
                          size="small"
                          onClick={() => onAction(enrollment.id)}
                        >
                          Confirm
                        </Button>
                      )}
                    </TableCell>
                  </TableRow>
                )))}
            </TableBody>
          </Table>
        </TableContainer>
      )}
    </Stack>
  )
}