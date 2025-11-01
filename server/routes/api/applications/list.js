import { StatusCodes } from 'http-status-codes';
import { z } from 'zod';

import Application from '#models/application.js';

export default async function (fastify, opts) {
  fastify.get('/', {
    schema: {
      description: 'Returns a paginated list of Applications.',
      querystring: z.object({
        page: z.coerce.number().optional(),
        perPage: z.coerce.number().optional(),
        treatmentCenterId: z.string().uuid().optional(),
        outreachWorkerId: z.string().uuid().optional(),
        status: z.enum(['pending', 'approved', 'denied']).optional(),
      }),
      response: {
        [StatusCodes.OK]: z.array(Application.ResponseSchema),
      }
    },
  },
  async function (request, reply) {
    const { page = '1', perPage = '25', treatmentCenterId, outreachWorkerId, status } = request.query;
    const where = {};
    if (treatmentCenterId) {
      where.treatmentCenterId = treatmentCenterId;
    }
    if (outreachWorkerId) {
      where.outreachWorkerId = outreachWorkerId;
    }
    if (status) {
      where.status = status;
    }
    const options = {
      page,
      perPage,
      where,
      include: {
        client: true,
        treatmentCenter: true,
        outreachWorker: true,
      },
      orderBy: [
        { createdAt: 'desc' }
      ]
    };
    const { records, total } = await fastify.prisma.application.paginate(options);
    reply.setPaginationHeaders(page, perPage, total).send(records);
  });
}

