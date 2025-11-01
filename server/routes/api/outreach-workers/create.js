import { StatusCodes } from 'http-status-codes';

import OutreachWorker from '#models/outreach-worker.js';

export default async function (fastify, opts) {
  fastify.post('/',
    {
      schema: {
        description: 'Creates a new Outreach Worker.',
        body: OutreachWorker.AttributesSchema,
        response: {
          [StatusCodes.CREATED]: OutreachWorker.ResponseSchema,
        },
      },
    },
    async function (request, reply) {
      const data = await fastify.prisma.outreachWorker.create({
        data: request.body,
      });
      return reply.code(StatusCodes.CREATED).send(data);
    });
}

