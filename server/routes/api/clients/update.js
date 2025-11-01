import { StatusCodes } from 'http-status-codes';
import { z } from 'zod';

import Client from '#models/client.js';

export default async function (fastify, opts) {
  fastify.patch(
    '/:id',
    {
      schema: {
        description: 'Updates a Client by id',
        params: z.object({
          id: z.string().uuid()
        }),
        body: Client.UpdateSchema,
        response: {
          [StatusCodes.OK]: Client.ResponseSchema,
          [StatusCodes.NOT_FOUND]: z.null(),
        },
      },
    },
    async (request, reply) => {
      const { id } = request.params;
      const data = await fastify.prisma.client.update({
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

