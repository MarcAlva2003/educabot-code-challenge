import { Typography, Paper, Box } from '@mui/material'
import { Layout } from '../components/Layout'

export const Settings = () => {
  return (
    <Layout>
      <Box sx={{ mt: 4 }}>
        <Paper sx={{ p: 4, textAlign: 'center' }}>
          <Typography variant="h4" gutterBottom>
            Settings
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Application settings will appear here.
          </Typography>
        </Paper>
      </Box>
    </Layout>
  )
}
