import { Prisma } from '@prisma/client';
import { z } from 'zod';

import Base from './base.js';

const ApplicationStatusSchema = z.enum(['pending', 'approved', 'denied']);

const ApplicationAttributesSchema = z.object({
  status: ApplicationStatusSchema.default('pending'),
  clientId: z.string().uuid(),
  treatmentCenterId: z.string().uuid(),
  outreachWorkerId: z.string().uuid(),
  notes: z.string().optional(),
});

const ApplicationResponseSchema = ApplicationAttributesSchema.extend({
  id: z.string().uuid(),
  reviewedAt: z.coerce.date().nullable(),
  createdAt: z.coerce.date(),
  updatedAt: z.coerce.date(),
});

const ApplicationUpdateSchema = z.object({
  status: ApplicationStatusSchema.optional(),
  notes: z.string().optional(),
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

