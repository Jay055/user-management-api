import type { Request, Response } from 'express'
import mongoose from 'mongoose'
import { User } from '../models/User.js'

export const getUserById = async (req: Request, res: Response): Promise<void> => {
    const { id } = req.params

    if (!id || !mongoose.Types.ObjectId.isValid(id)) {
        res.status(400).json({ error: 'Invalid user ID format' })
        return
    }

    try {
        const user = await User.findOne({ _id: id, age: { $gt: 21 } })
        if (!user) {
            res.status(404).json({ error: 'User not found or underage' })
            return
        }
        res.status(200).json(user)
    } catch (err) {
        console.error(err)
        res.status(500).json({ error: 'Server error' })
    }
}

export const getUsers = async (req: Request, res: Response): Promise<void> => {
    try {
        const users = await User.find({ age: { $gt: 21 } })
        res.status(200).json(users)
    } catch (err) {
        console.error(err)
        res.status(500).json({ error: 'Server error' })
    }
}