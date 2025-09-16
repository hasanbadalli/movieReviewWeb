import { UserModel } from "../models/user.model";

type CreateUserDTO = {
  email: string;
  name?: string;
};
type UpdateUserDto = Partial<CreateUserDTO>;

export const createUser = async (data: CreateUserDTO) => UserModel.create(data);
export const getUsers = async () => UserModel.find().lean();
export const getUserById = async (id: string) => UserModel.findById(id).lean();
export const updateUserById = (id: string, dto: UpdateUserDto) =>
  UserModel.findByIdAndUpdate(id, dto, {
    new: true,
    runValidators: true,
  }).lean();
export const deleteUserById = async (id: string) => {
  const res = await UserModel.findByIdAndDelete(id).lean();
  return !!res;
};
