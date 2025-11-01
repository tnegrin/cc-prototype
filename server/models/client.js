import { Prisma } from '@prisma/client';
import { z } from 'zod';

import Base from './base.js';

const ClientAttributesSchema = z.object({
  identifier: z.string().optional(),
  name: z.string().min(1, 'Name is required'),
  description: z.string().optional(),
  pets: z.boolean().default(false),
  qualifications: z.string().optional(),
  servicesNeeded: z.string().optional(),
});

const ClientResponseSchema = ClientAttributesSchema.extend({
  id: z.string().uuid(),
  createdAt: z.coerce.date(),
  updatedAt: z.coerce.date(),
});

const ClientUpdateSchema = ClientAttributesSchema.partial();

export class Client extends Base {
  static AttributesSchema = ClientAttributesSchema;
  static ResponseSchema = ClientResponseSchema;
  static UpdateSchema = ClientUpdateSchema;

  constructor (data) {
    super(Prisma.ClientScalarFieldEnum, data);
  }
}

export default Client;

