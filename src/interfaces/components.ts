import { type ChipPropsColorOverrides } from '@mui/material'
import type { OverridableStringUnion } from '@mui/types'

export type ChipColors = OverridableStringUnion<'default' | 'primary' | 'secondary' | 'error' | 'info' | 'success' | 'warning', ChipPropsColorOverrides>
