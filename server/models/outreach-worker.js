import { Prisma } from '@prisma/client';
import { z } from 'zod';

import Base from './base.js';

const OutreachWorkerAttributesSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  team: z.preprocess((val) => val === '' ? null : val, z.string().nullable().optional()),
  contactInfo: z.preprocess((val) => val === '' ? null : val, z.string().nullable().optional()),
  platform: z.preprocess((val) => val === '' ? null : val, z.string().nullable().optional()),
});

const OutreachWorkerResponseSchema = OutreachWorkerAttributesSchema.extend({
  id: z.string().uuid(),
  createdAt: z.coerce.date(),
  updatedAt: z.coerce.date(),
});

const OutreachWorkerUpdateSchema = OutreachWorkerAttributesSchema.partial();

export class OutreachWorker extends Base {
  static AttributesSchema = OutreachWorkerAttributesSchema;
  static ResponseSchema = OutreachWorkerResponseSchema;
  static UpdateSchema = OutreachWorkerUpdateSchema;

  constructor (data) {
    super(Prisma.OutreachWorkerScalarFieldEnum, data);
  }
}

export default OutreachWorker;

