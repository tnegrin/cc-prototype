import { StatusCodes } from 'http-status-codes';
import { z } from 'zod';

import Application from '#models/application.js';

export default async function (fastify, opts) {
  fastify.patch(
    '/:id',
    {
      schema: {
        description: 'Updates an Application by id (approve/deny)',
        params: z.object({
          id: z.string().uuid()
        }),
        body: Application.UpdateSchema,
        response: {
          [StatusCodes.OK]: Application.ResponseSchema,
          [StatusCodes.NOT_FOUND]: z.null(),
        },
      },
    },
    async (request, reply) => {
      const { id } = request.params;
      const updateData = { ...request.body };
      
      // If status is being changed to approved or denied, set reviewedAt
      if (updateData.status && ['approved', 'denied'].includes(updateData.status)) {
        updateData.reviewedAt = new Date();
        
        // If approved, increment reserved beds on treatment center
        if (updateData.status === 'approved') {
          const application = await fastify.prisma.application.findUnique({
            where: { id },
            include: { treatmentCenter: true },
          });
          
          if (application && application.status === 'pending') {
            await fastify.prisma.treatmentCenter.update({
              where: { id: application.treatmentCenterId },
              data: {
                availableBeds: { decrement: 1 },
                reservedBeds: { increment: 1 },
              },
            });
          }
        }
      }
      
      const data = await fastify.prisma.application.update({
        where: { id },
        data: updateData,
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

