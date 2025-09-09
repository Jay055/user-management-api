import dotenv from 'dotenv'
import { connectDB } from './config/db.js'
import { User } from './models/User.js'

dotenv.config()

const seedUsers = async () => {
    try {
        await connectDB()

        await User.deleteMany({})
        const users = await User.insertMany([
            { name: 'John Bar', email: 'john.bar@foo.com', age: 40 },
            { name: 'Jane Foo', email: 'jane.foo@foo.com', age: 35 },
            { name: 'James Jones', email: 'james.jones@foo.com', age: 30 },
            { name: 'Mike Doug', email: 'mike.doug@foo.com', age: 20 },
        ])
        console.log(
            'Seeded users:',
            users.map((u) => ({ id: u._id, name: u.name }))
        )
        process.exit(0)
    } catch (err) {
        console.error('Seeding error', err)
        process.exit(1)
    }
}

seedUsers()
