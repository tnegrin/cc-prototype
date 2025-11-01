import { StatusCodes } from 'http-status-codes';
import { z } from 'zod';

import Application from '#models/application.js';

export default async function (fastify, opts) {
  fastify.get(
    '/:id',
    {
      schema: {
        description: 'Returns an Application by id',
        params: z.object({
          id: z.string().uuid()
        }),
        response: {
          [StatusCodes.OK]: Application.ResponseSchema,
          [StatusCodes.NOT_FOUND]: z.null(),
        },
      },
    },
    async (request, reply) => {
      const { id } = request.params;
      const data = await fastify.prisma.application.findUnique({
        where: { id },
        include: {
          client: true,
          treatmentCenter: true,
          outreachWorker: true,
        },
      });
      if (!data) {
        return reply.code(StatusCodes.NOT_FOUND).send();
      }
      reply.send(data);
    }
  );
}

