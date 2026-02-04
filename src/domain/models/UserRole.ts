import { EUserRole } from "../enums/EUserRole"

export type UserRole = {
    id: number
    name: string            // "Student"
    type: EUserRole
    description?: string

    nbUsers?: number
    documentId?: string

    createdAt: Date
    updatedAt: Date
    publishedAt?: Date
}