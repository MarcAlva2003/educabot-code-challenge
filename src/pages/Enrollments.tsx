import {
  Alert,
  Card,
  CardContent,
  Grid,
  Stack,
  Typography,
} from '@mui/material'
import { EnrollmentsTable } from '../components/EnrollmentsTable'
import { NewEnrollmentForm } from '../components/NewEnrollmentForm'
import { useEnrollments } from '../hooks/useEnrollments'
import { Layout } from '../components/Layout'

export const Enrollments = () => {
  const { loading, error, filteredEnrollments, statusFilter, onStatusFilterChange, confirmEnrollment, addEnrollment, textFilter, onTextFilterChange } = useEnrollments();

  if (error) return (
    <Layout>
      <Alert severity="error">{error.message}</Alert>
    </Layout>
  )

  return (
    <Layout>
      <Stack spacing={3}>
        <Typography variant="h4" component="h1" gutterBottom>
          Enrollments Overview
        </Typography>

        <Grid container spacing={3}>
          <Grid size={{ xs: 12, md: 8 }}>
            <Card>
              <CardContent>
                <EnrollmentsTable
                  data={filteredEnrollments}
                  statusFilter={statusFilter}
                  onStatusFilterChange={onStatusFilterChange}
                  textFilter={textFilter}
                  onTextFilterChange={onTextFilterChange}
                  onAction={confirmEnrollment}
                  loading={loading}
                />
              </CardContent>
            </Card>
          </Grid>
          <Grid size={{ xs: 12, md: 4 }}>
            <NewEnrollmentForm onCreate={addEnrollment} />
          </Grid>
        </Grid>
      </Stack>
    </Layout>
  )
}
