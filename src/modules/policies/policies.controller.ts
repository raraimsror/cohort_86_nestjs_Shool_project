import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  ParseIntPipe,
  Post,
  Put,
} from '@nestjs/common';
import PoliciesService from './policies.service.js';
import { PoliciesSaveDto } from './dto/requests/policies.save-dto.js';
import { PoliciesDto } from './dto/responses/policies.dto.js';


@Controller('policies') // http://localhost:3000/policies
export default class PoliciesController {
  constructor(private readonly service: PoliciesService) {}

    @Post()
  @HttpCode(HttpStatus.CREATED)
  async createPolicyRequest(
    @Body() savePolicyDto: PoliciesSaveDto
): Promise<PoliciesDto> {
    return await this.service.createPolicy(savePolicyDto);
  }

  @Get()
  async getAllActivePoliciesRequest(): Promise<PoliciesDto[]> {
    return await this.service.getAllActivePolicies();
  }

  
 @Get(":id")
@HttpCode(HttpStatus.OK)
  async getActivePolicyByIdRequest(
    @Param("id", ParseIntPipe) id: number
  ): Promise<PoliciesDto | null> {
    return await this.service.getActivePolicyById(id);
  }


  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  async deletePolicyByIdRequest(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<void> {
    await this.service.deleteById(id);
    id;
  }

  @Put(':id/restore')
  @HttpCode(HttpStatus.NO_CONTENT)
  async restorePolicyByIdRequest(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<void> {
    await this.service.restoreById(id);
  }

  @Put(':policyId/add-car/:carId')
  @HttpCode(HttpStatus.NO_CONTENT)
  async setOwnerToActiveCarRequest(
    @Param('policyId', ParseIntPipe) policyId: number,
    @Param('carId', ParseIntPipe) carId: number,
  ): Promise<void> {
    await this.service.addActiveCarToActivePolicy(policyId, carId);
  }


}