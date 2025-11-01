import { Prisma } from '@prisma/client';
import { z } from 'zod';

import Base from './base.js';

const ApplicationStatusSchema = z.enum(['pending', 'approved', 'denied']);

const ApplicationAttributesSchema = z.object({
  status: ApplicationStatusSchema.default('pending'),
  clientId: z.string().uuid(),
  treatmentCenterId: z.string().uuid(),
  outreachWorkerId: z.string().uuid(),
  notes: z.preprocess((val) => val === '' ? null : val, z.string().nullable().optional()),
});

const ApplicationResponseSchema = ApplicationAttributesSchema.extend({
  id: z.string().uuid(),
  reviewedAt: z.coerce.date().nullable(),
  createdAt: z.coerce.date(),
  updatedAt: z.coerce.date(),
}).passthrough(); // Allow extra fields (client, treatmentCenter, outreachWorker) added by Prisma includes

const ApplicationUpdateSchema = z.object({
  status: ApplicationStatusSchema.optional(),
  notes: z.preprocess((val) => val === '' ? null : val, z.string().nullable().optional()),
});

export class Application extends Base {
  static StatusSchema = ApplicationStatusSchema;
  static AttributesSchema = ApplicationAttributesSchema;
  static ResponseSchema = ApplicationResponseSchema;
  static UpdateSchema = ApplicationUpdateSchema;

  constructor (data) {
    super(Prisma.ApplicationScalarFieldEnum, data);
  }

  get isPending () {
    return this.status === 'pending';
  }

  get isApproved () {
    return this.status === 'approved';
  }

  get isDenied () {
    return this.status === 'denied';
  }

  get isReviewed () {
    return !!this.reviewedAt;
  }
}

export default Application;

