import mongoose, { Schema, Document } from 'mongoose';
import * as bcrypt from 'bcryptjs';
import { IsEmail } from "class-validator"

export enum UserRole {
    ADMIN = "admin",
    MODERATOR = "moderator",
    USER = "user"
}

export interface IProfile {
    bio?: string;
    gender?: string;
    avatarUrl?: string;
}

export interface IList {
    name: string;
    npcIds: string[];
}

export interface IUser extends Document {
    username: string;
    email: string;
    password: string;
    role: UserRole;
    profile?: IProfile;
    lists?: IList[];
}

export const ListSchema: Schema = new Schema<IList>(
    {
        name: {
            type: String,
            required: true
        },
        npcIds: {
            type: [String],
            default: []
        }
    },
    {
        _id: false
    }
);

export const ProfileSchema: Schema = new Schema<IProfile>(
    {
        bio: { type: String },
        gender: { type: String },
        avatarUrl: { type: String }
    },
    { _id: false }
);

export const UserSchema: Schema<IUser> = new Schema<IUser>(
    {
        username: {
            type: String,
            required: true,
            unique: true
        },
        email: {
            type: String,
            required: true,
            unique: true,
            validate: [IsEmail, 'Invalid email']
        },
        password: {
            type: String,
            required: true
        },
        role: {
            type: String,
            enum: Object.values(UserRole),
            default: UserRole.USER
        },
        profile: {
            type: ProfileSchema,
            default: {}
        },
        lists: {
            type: [ListSchema],
            default: []
        }
    },
    {
        timestamps: true
    }
);

UserSchema.methods.comparePassword = async function (candidatePassword: string): Promise<boolean> {
    return bcrypt.compare(candidatePassword, this.password);
};

export const User = mongoose.model<IUser>('User', UserSchema);
