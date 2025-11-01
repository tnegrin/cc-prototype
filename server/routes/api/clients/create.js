import { StatusCodes } from 'http-status-codes';

import Client from '#models/client.js';

export default async function (fastify, opts) {
  fastify.post('/',
    {
      schema: {
        description: 'Creates a new Client.',
        body: Client.AttributesSchema,
        response: {
          [StatusCodes.CREATED]: Client.ResponseSchema,
        },
      },
    },
    async function (request, reply) {
      const data = await fastify.prisma.client.create({
        data: request.body,
      });
      return reply.code(StatusCodes.CREATED).send(data);
    });
}

