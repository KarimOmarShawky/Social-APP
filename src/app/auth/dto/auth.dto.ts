import {Gender} from "../enums/enum";

export interface RegisterDTO {
    username: string;
    email: string;
    password: string;
    phoneNumber?: string;
    gender: Gender;
}
export interface LoginDTO {
    email: string;
    password: string;
}
export interface SendOtpDTO {
    email: string;
}
export interface VerifyDTO {
    email: string;
    code: string;
}