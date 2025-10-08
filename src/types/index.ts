export interface User {
  id: string
  name: string
  email: string
  phone: string
  address: {
    street: string
    city: string
    country: string
    zipCode: string
  }
  age: number
}

export interface Product {
  id: string
  name: string
  price: string
  description: string
  category: string
  inStock: boolean
  rating: number
}

export interface ResponseData {
  _id: string
  payload: {
    user: User
    product: Product
    timestamp: string
  }
  response: unknown
  timestamp: string
  __v?: number
}

export interface ApiResponse {
  data: ResponseData[]
  pagination: {
    total: number
    page: number
    limit: number
    pages: number
  }
}

export interface TableParams {
  pagination?: {
    current?: number
    pageSize?: number
    total?: number
  }
}
