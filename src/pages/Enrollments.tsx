import {
  Alert,
  Box,
  Card,
  CardContent,
  CircularProgress,
  Grid,
  Stack,
  Typography,
} from '@mui/material'
import { EnrollmentsTable } from '../components/EnrollmentsTable'
import { NewEnrollmentForm } from '../components/NewEnrollmentForm'
import { useEnrollments } from '../hooks/useEnrollments'
import { Layout } from '../components/Layout'

export const Enrollments = () => {
  const { loading, error, filteredEnrollments, statusFilter, setStatusFilter, confirmEnrollment, addEnrollment } = useEnrollments()

  if (loading) return (
    <Layout>
      <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
        <CircularProgress />
      </Box>
    </Layout>
  )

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
                  filter={statusFilter}
                  onFilterChange={setStatusFilter}
                  onAction={confirmEnrollment}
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
