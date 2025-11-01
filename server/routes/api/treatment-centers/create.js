import { StatusCodes } from 'http-status-codes';
import { z } from 'zod';

import TreatmentCenter from '#models/treatment-center.js';

export default async function (fastify, opts) {
  fastify.post('/',
    {
      schema: {
        description: 'Creates a new Treatment Center.',
        body: TreatmentCenter.AttributesSchema,
        response: {
          [StatusCodes.CREATED]: TreatmentCenter.ResponseSchema,
        },
      },
    },
    async function (request, reply) {
      const data = await fastify.prisma.treatmentCenter.create({
        data: request.body,
      });
      return reply.code(StatusCodes.CREATED).send(data);
    });
}

