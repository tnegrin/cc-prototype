import { StatusCodes } from 'http-status-codes';
import { z } from 'zod';

import TreatmentCenter from '#models/treatment-center.js';

export default async function (fastify, opts) {
  fastify.patch(
    '/:id',
    {
      schema: {
        description: 'Updates a Treatment Center by id',
        params: z.object({
          id: z.string().uuid()
        }),
        body: TreatmentCenter.UpdateSchema,
        response: {
          [StatusCodes.OK]: TreatmentCenter.ResponseSchema,
          [StatusCodes.NOT_FOUND]: z.null(),
        },
      },
    },
    async (request, reply) => {
      const { id } = request.params;
      const data = await fastify.prisma.treatmentCenter.update({
        where: { id },
        data: request.body,
      });
      if (!data) {
        return reply.code(StatusCodes.NOT_FOUND).send();
      }
      reply.send(data);
    }
  );
}

