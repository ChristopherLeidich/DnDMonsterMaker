export type UserRole = 'admin' | 'moderator' | 'user';

export interface UserList {
    name: string;
    npcIds: string[];
}

export interface UserProfile {
    bio?: string;
    gender?: string;
    avatarUrl?: string;
}

export interface UserData {
    id?: string;
    username: string;
    email: string;
    role?: UserRole;
    profile?: UserProfile;
    lists?: UserList[];
    createdAt?: string;
    updatedAt?: string;
}