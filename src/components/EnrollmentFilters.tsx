import React from "react"
import { FormControl, InputLabel, Select, MenuItem, Box, Grid, TextField } from "@mui/material"

type EnrollmentFiltersProps = {
  currentStatusFilter: string
  onStatusFilterChange: (filter: string) => void
  currentTextFilter: string
  onTextFilterChange: (filter: string) => void
}

export const EnrollmentFilters: React.FC<EnrollmentFiltersProps> = ({
  currentStatusFilter,
  currentTextFilter,
  onStatusFilterChange,
  onTextFilterChange,
}) => {
  return (
    <Box>
      <div style={{ display: 'flex', gap: '1rem' }}>
        <FormControl style={{ width: 220 }}>
          <TextField
            label="Filter by Name or Email"
            value={currentTextFilter}
            onChange={(e) => onTextFilterChange(e.target.value)}
          />
        </FormControl>
        <FormControl style={{ width: 120 }}>
          <InputLabel id="status-filter-label">Filter by Status</InputLabel>
          <Select
            labelId="status-filter-label"
            id="status-filter"
            value={currentStatusFilter}
            label="Filter by Status"
            onChange={(e) => onStatusFilterChange(e.target.value)}
          >
            <MenuItem value="all">All</MenuItem>
            <MenuItem value="pending">Pending</MenuItem>
            <MenuItem value="confirmed">Confirmed</MenuItem>
            <MenuItem value="cancelled">Cancelled</MenuItem>
          </Select>
        </FormControl>
      </div>
    </Box>
  )
}
