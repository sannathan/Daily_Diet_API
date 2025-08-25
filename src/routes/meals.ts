import type { FastifyInstance } from "fastify";
import z from "zod";
import { prisma } from "../lib/prisma.js";

export default function mealsRoutes(app: FastifyInstance) {
  app.post("/", async (request, reply) => {
    const createMealBodySchema = z.object({
      name: z.string(),
      description: z.string(),
      datetime: z.iso.datetime(),
      is_on_diet: z.boolean().default(true),
      userId: z.number(),
    });

    const { name, description, datetime, is_on_diet, userId } =
      createMealBodySchema.parse(request.body);

    await prisma.meal.create({
      data: {
        name,
        description,
        datetime,
        is_on_diet,
        userId,
      },
    });

    return reply.status(201).send()
  });
}
