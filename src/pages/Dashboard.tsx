import { Typography, Paper, Box } from '@mui/material'
import { Layout } from '../components/Layout'

export const Dashboard = () => {
  return (
    <Layout>
      <Box sx={{ mt: 4 }}>
        <Paper sx={{ p: 4, textAlign: 'center' }}>
          <Typography variant="h4" gutterBottom>
            Welcome to Dashboard
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Select an option from the sidebar to get started.
          </Typography>
        </Paper>
      </Box>
    </Layout>
  )
}
