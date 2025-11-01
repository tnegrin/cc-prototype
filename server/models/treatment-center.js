import { Prisma } from '@prisma/client';
import { z } from 'zod';

import Base from './base.js';

const TreatmentCenterAttributesSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  location: z.string().min(1, 'Location is required'),
  contactInfo: z.string().min(1, 'Contact info is required'),
  availableBeds: z.number().int().min(0).default(0),
  reservedBeds: z.number().int().min(0).default(0),
  eligibilityCriteria: z.preprocess((val) => val === '' ? null : val, z.string().nullable().optional()),
  servicesOffered: z.preprocess((val) => val === '' ? null : val, z.string().nullable().optional()),
  exclusionList: z.preprocess((val) => val === '' ? null : val, z.string().nullable().optional()),
  updateMethod: z.preprocess((val) => val === '' ? null : val, z.string().nullable().optional()),
});

const TreatmentCenterResponseSchema = TreatmentCenterAttributesSchema.extend({
  id: z.string().uuid(),
  createdAt: z.coerce.date(),
  updatedAt: z.coerce.date(),
});

const TreatmentCenterUpdateSchema = TreatmentCenterAttributesSchema.partial();

export class TreatmentCenter extends Base {
  static AttributesSchema = TreatmentCenterAttributesSchema;
  static ResponseSchema = TreatmentCenterResponseSchema;
  static UpdateSchema = TreatmentCenterUpdateSchema;

  constructor (data) {
    super(Prisma.TreatmentCenterScalarFieldEnum, data);
  }

  get totalBeds () {
    return this.availableBeds + this.reservedBeds;
  }

  get hasAvailability () {
    return this.availableBeds > 0;
  }
}

export default TreatmentCenter;

