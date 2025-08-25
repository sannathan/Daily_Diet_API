import type { FastifyInstance } from "fastify";
import z from "zod";

export default function mealsRoutes(app: FastifyInstance){
    app.post('/', async (request, reply) => {
        const createMealBodySchema = z.object({
            name: z.string(),
            description: z.string(),
            datetime: z.
        })
    })

}