import { Hono } from 'hono'
import userRouter from './UserRouter'

const routes = new Hono()

routes.route('/users', userRouter)

export default routes
