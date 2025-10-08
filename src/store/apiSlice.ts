import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react"
import config from "../config"
import type { ApiResponse, ResponseData } from "../types"

export const apiSlice = createApi({
  reducerPath: "api",
  baseQuery: fetchBaseQuery({
    baseUrl: config.API_BASE_URL,
  }),
  tagTypes: ["Response"],
  endpoints: (builder) => ({
    getResponses: builder.query<ApiResponse, { page?: number; limit?: number }>(
      {
        query: ({ page = 1, limit = 50 } = {}) =>
          `data?page=${page}&limit=${limit}`,
        providesTags: ["Response"],
      }
    ),
    getResponseById: builder.query<ResponseData, string>({
      query: (id) => `data/${id}`,
      providesTags: (_result, _error, id) => [{ type: "Response", id }],
    }),
  }),
})

export const { useGetResponsesQuery, useGetResponseByIdQuery } = apiSlice
