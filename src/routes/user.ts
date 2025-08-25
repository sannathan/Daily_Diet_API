import { type FastifyInstance } from "fastify";
import z from "zod";
import { prisma } from "../lib/prisma";

export async function userRoutes (app: FastifyInstance){
    app.post(
        '/', async (request, reply) => {
            const createUserBodySchema = z.object({
                name: z.string(),
            })
            
            const { name } = createUserBodySchema.parse(request.body)
            
            await prisma.user.create({
                data: {
                    name,
                }
            })
            
            return reply.status(201).send()
        }
    )
    app.get('/', async (request, reply) => {
        const users = await prisma.user.findMany()

        return reply.status(200).send({ users })
    })
}