import { Schema, model } from "mongoose";
import { Gender, Provider } from "../../auth/enums/enum";
import { IUser } from "../../../lib/interface/user.interface";

const schema = new Schema<IUser>({
  userName: {
    type: String,
    required: true,
    trim: true,
    unique: true,
    maxlength: 20,
    minlength: 3,
  },
  email: {
    type: String,
    required: true,
    unique: true,
    trim: true,
    minlength: 3,
    lowercase: true,
  },
  phoneNumber: { type: String, trim: true },
  password: {
    type: String,
    required: function (this) {
      return this.provider === Provider.Local;
    },
  },
  provider: {
    type: Number,
    enum: Object.values(Provider).filter((value) => typeof value === "number"),
    default: Provider.Local,
  },
  gender: {
    type: Number,
    enum: Object.values(Gender).filter((value) => typeof value === "number"),
    default: Gender.Male,
  },
});

export const User = model("User", schema);
