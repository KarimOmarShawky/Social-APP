import {RegisterDTO, SendOtpDTO, VerifyDTO} from "../dto/auth.dto";
import userRepo from "../../user/repo/user.repo";
import { IUser } from "../../../lib/interface/user.interface";
import { Provider } from "../enums/enum";


export class AuthService {
    constructor() {
    }

    async login() {
    }

    async register(registerDTO: RegisterDTO): Promise<IUser> {
        const email = registerDTO.email.trim().toLowerCase();

        const checkExistence = await userRepo.findByEmail(email);

        if (checkExistence) {
            throw new Error("Email already exists");
        }

        const newUser: IUser = {
            userName: registerDTO.username.trim(),
            email,
            password: registerDTO.password,
            provider: Provider.Local,
            gender: registerDTO.gender,
            phoneNumber: registerDTO.phoneNumber?.trim(),
        };

        return await userRepo.create(newUser);
    }

    async sendOtp(sendOtpDTO: SendOtpDTO): Promise<void> {
    }

    async verifyAccount(verifyDTO: VerifyDTO): Promise<void> {
    }

    
}

export const authService = new AuthService();
