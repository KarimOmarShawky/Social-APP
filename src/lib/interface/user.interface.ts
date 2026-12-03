import { Gender, Provider } from "../../app/auth/enums/enum";

//contract for user model
export interface IUser {
  userName: string;
  email: string;
  password: string;
  provider: Provider;
  gender: Gender;
  phoneNumber?: string;
}
