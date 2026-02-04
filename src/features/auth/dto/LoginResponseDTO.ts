// features/auth/api/dtos/LoginResponseDto.ts

import { User } from "@/src/domain/models"

export type LoginResponseDto = {
    data: {
        login: {
            jwt: string
            user: User
        }
    }
}
