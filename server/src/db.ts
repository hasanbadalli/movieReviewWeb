import mongoose from 'mongoose'

let isConnected = false

export async function connectMongo(uri: string) {
  if (isConnected) return
  mongoose.set('strictQuery', true)
  await mongoose.connect(uri)
  isConnected = true
  console.log('✅ MongoDB connected')
}

export async function disconnectMongo() {
  if (!isConnected) return
  await mongoose.disconnect()
  isConnected = false
  console.log('🛑 MongoDB disconnected')
}
