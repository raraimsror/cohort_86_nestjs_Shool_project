import { Validate, Min } from 'class-validator';
import { INSURANCE_TYPES } from '../../enums/insurance.enum.js';
import { CoverageValidation } from '../../validation/coverage.validation.js';
import { DatesValidation } from '../../validation/dates.validation.js';
import { Type } from 'class-transformer';

// DTO запроса на создание полиса (приходит от клиента)
export class PoliciesSaveDto {
  type: INSURANCE_TYPES; // Вид страхования

  @Min(1)
  holderId: number; // id страхователя (владельца полиса)

  @Min(1)
  agentId: number; // id агента, оформившего полис

  @Validate(CoverageValidation, {
    message:
      'Coverage should be equal or greater than 1000 for Liability insurance and equal or greater than 1500 for Casco insurance',
  })
  coverage: number; // Страховая сумма (в обычных единицах)

  @Validate(DatesValidation, {
    message:
      'Issue date should not be later than the current date. Max insurance period is 5 years. Expiration date should not be earlier then the issue date',
  })

    @Type((): DateConstructor => Date)
  issuedAt: Date; // Дата выдачи

  @Type((): DateConstructor => Date)
  expiresAt: Date; // Дата окончания
}
