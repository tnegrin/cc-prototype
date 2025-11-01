import { StatusCodes } from 'http-status-codes';
import { z } from 'zod';

import Application from '#models/application.js';

export default async function (fastify, opts) {
  fastify.post('/',
    {
      schema: {
        description: 'Creates a new Application.',
        body: Application.AttributesSchema,
        response: {
          [StatusCodes.CREATED]: Application.ResponseSchema,
        },
      },
    },
    async function (request, reply) {
      const data = await fastify.prisma.application.create({
        data: request.body,
        include: {
          client: true,
          treatmentCenter: true,
          outreachWorker: true,
        },
      });
      return reply.code(StatusCodes.CREATED).send(data);
    });
}

