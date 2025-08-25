import fastify from "fastify";
import { userRoutes } from "./routes/user";
import mealsRoutes from "./routes/meals.js";

export const app = fastify()

app.register(userRoutes, {
    prefix: 'users',
})

app.register(mealsRoutes, {
    prefix: 'meals'
})