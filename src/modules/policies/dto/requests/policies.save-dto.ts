import { INSURANCE_TYPES } from '../../enums/insurance.enum.js';

// DTO запроса на создание полиса (приходит от клиента)
export class PoliciesSaveDto {
  type: INSURANCE_TYPES; // Вид страхования
  holderId: number;      // id страхователя (владельца полиса)
  agentId: number;       // id агента, оформившего полис
  coverage: number;      // Страховая сумма (в обычных единицах)
  issuedAt: Date;        // Дата выдачи
  expiresAt: Date;       // Дата окончания
}