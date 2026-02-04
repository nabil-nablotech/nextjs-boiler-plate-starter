import { UserRole } from "./UserRole"


export type User = {
    id: string,
    username: string,
    email: string,
    role: UserRole | null,
    blocked: boolean,
    confirmed?: boolean,
    documentId?: string,
}
