import { Hono } from 'hono'
import { UserController } from '../controllers'

const userRouter = new Hono()

userRouter.post('/', UserController.create)
userRouter.get('/', UserController.list)
userRouter.get('/:id', UserController.get)
userRouter.put('/:id', UserController.update)
userRouter.delete('/:id', UserController.deleteUser)

export default userRouter
