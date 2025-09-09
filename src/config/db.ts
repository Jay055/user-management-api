import mongoose from 'mongoose'

export const connectDB = async (): Promise<void> => {
    try {
        const uri = process.env.MONGO_URI as string
        if (!uri) {
            throw new Error('MONGO_URI is not set')
        }
        await mongoose.connect(uri)
        console.log('MongoDB connected')
    } catch (error) {
        console.error(error)
        process.exit(1)
    }
}
