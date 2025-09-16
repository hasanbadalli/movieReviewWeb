import mongoose, { Schema, InferSchemaType } from 'mongoose'

const UserSchema = new Schema({
  email: { type: String, required: true, unique: true, trim: true, lowercase: true },
  name:  { type: String, trim: true },
}, { timestamps: true })

export type User = InferSchemaType<typeof UserSchema>
export const UserModel = mongoose.models.User || mongoose.model('User', UserSchema)


