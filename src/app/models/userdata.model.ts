export type UserRole = 'user' | 'admin' | 'moderator';

export interface UserProfile {
    gender?: string;
    bio?: string;
    avatarUrl?: string;
}

export interface UserData {
    id: string;
    username: string;
    email: string;
    role: UserRole;
    profile?: UserProfile;
}

export interface LoginResponse {
    token: string;
    user: UserData;
}