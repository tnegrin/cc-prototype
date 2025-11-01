import { StatusCodes } from 'http-status-codes';
import { z } from 'zod';

import TreatmentCenter from '#models/treatment-center.js';

export default async function (fastify, opts) {
  fastify.get('/', {
    schema: {
      description: 'Returns a paginated list of Treatment Centers.',
      querystring: z.object({
        page: z.coerce.number().optional(),
        perPage: z.coerce.number().optional(),
      }),
      response: {
        [StatusCodes.OK]: z.array(TreatmentCenter.ResponseSchema),
      }
    },
  },
  async function (request, reply) {
    const { page = '1', perPage = '25' } = request.query;
    const options = {
      page,
      perPage,
      orderBy: [
        { name: 'asc' }
      ]
    };
    const { records, total } = await fastify.prisma.treatmentCenter.paginate(options);
    reply.setPaginationHeaders(page, perPage, total).send(records);
  });
}

