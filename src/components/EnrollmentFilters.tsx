import React from "react"
import { FormControl, InputLabel, Select, MenuItem, Box, TextField, IconButton } from "@mui/material"
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';

interface EnrollmentFiltersProps {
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
    <Box sx={{ display: 'flex', gap: 2 }}>
      <FormControl sx={{ minWidth: 220 }}>
        <TextField
          label="Filter by Name or Email"
          value={currentTextFilter}
          onChange={(e) => onTextFilterChange(e.target.value)}
          size="small"
        />
      </FormControl>
      <FormControl sx={{ minWidth: 120 }} size="small">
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
      <Box sx={{ display: 'flex', justifyContent: 'flex-end', mb: 1 }}>
        <IconButton
          onClick={() => {
            onStatusFilterChange("all")
            onTextFilterChange("")
          }}
          disabled={currentStatusFilter === "all" && !currentTextFilter}
          size="small"
          title="Clear all filters"
        >
          <DeleteOutlineIcon />
        </IconButton>
      </Box>
    </Box>
  )
}
