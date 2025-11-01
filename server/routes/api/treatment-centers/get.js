import { StatusCodes } from 'http-status-codes';
import { z } from 'zod';

import TreatmentCenter from '#models/treatment-center.js';

export default async function (fastify, opts) {
  fastify.get(
    '/:id',
    {
      schema: {
        description: 'Returns a Treatment Center by id',
        params: z.object({
          id: z.string().uuid()
        }),
        response: {
          [StatusCodes.OK]: TreatmentCenter.ResponseSchema,
          [StatusCodes.NOT_FOUND]: z.null(),
        },
      },
    },
    async (request, reply) => {
      const { id } = request.params;
      const data = await fastify.prisma.treatmentCenter.findUnique({
        where: { id },
      });
      if (!data) {
        return reply.code(StatusCodes.NOT_FOUND).send();
      }
      reply.send(data);
    }
  );
}

