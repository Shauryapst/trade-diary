export interface AuthFormData {
  name: string
  email: string
  password: string
  confirmPassword: string
}

export interface AuthErrors {
  [key: string]: string
}

export interface User {
  id: string
  name?: string | null
  email: string
  createdAt: Date
}
