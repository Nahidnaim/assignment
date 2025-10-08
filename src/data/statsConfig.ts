import type { ApiResponse } from "../types"

export interface StatItem {
  title: string
  value: number
  precision: number
}

export const getStatsData = (data?: ApiResponse): StatItem[] => [
  {
    title: "Total Responses",
    value: data?.pagination.total || 0,
    precision: 0,
  },
  {
    title: "Current Page",
    value: data?.pagination.page || 1,
    precision: 0,
  },
  {
    title: "Total Pages",
    value: data?.pagination.pages || 0,
    precision: 0,
  },
  {
    title: "Items per Page",
    value: data?.pagination.limit || 10,
    precision: 0,
  },
]
