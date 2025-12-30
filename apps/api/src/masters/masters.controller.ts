import { Body, Controller, Get, Post, Query, Req, UseGuards } from '@nestjs/common';
import { IsNumber, IsOptional, IsString } from 'class-validator';
import { JwtAuthGuard } from '../rbac/jwt-auth.guard';
import { MastersService } from './masters.service';

class CreateCustomerDto {
  @IsString()
  name!: string;

  @IsOptional()
  @IsString()
  email?: string;

  @IsOptional()
  @IsString()
  phone?: string;

  @IsOptional()
  @IsString()
  address?: string;
}

class CreateSupplierDto {
  @IsString()
  name!: string;

  @IsOptional()
  @IsString()
  email?: string;

  @IsOptional()
  @IsString()
  phone?: string;
}

class CreateMaterialDto {
  @IsString()
  name!: string;

  @IsString()
  unit!: string;

  @IsNumber()
  rate!: number;
}

class CreateProcessDto {
  @IsString()
  name!: string;

  @IsNumber()
  rate!: number;
}

class CreateMachineDto {
  @IsString()
  name!: string;

  @IsOptional()
  @IsString()
  capability?: string;
}

@Controller('masters')
@UseGuards(JwtAuthGuard)
export class MastersController {
  constructor(private masters: MastersService) {}

  @Get('customers')
  listCustomers(@Query('page') page = '1', @Query('pageSize') pageSize = '20') {
    return this.masters.listCustomers(Number(page), Number(pageSize));
  }

  @Post('customers')
  createCustomer(@Req() req: { user: { userId: string } }, @Body() body: CreateCustomerDto) {
    return this.masters.createCustomer(req.user.userId, body);
  }

  @Get('suppliers')
  listSuppliers(@Query('page') page = '1', @Query('pageSize') pageSize = '20') {
    return this.masters.listSuppliers(Number(page), Number(pageSize));
  }

  @Post('suppliers')
  createSupplier(@Req() req: { user: { userId: string } }, @Body() body: CreateSupplierDto) {
    return this.masters.createSupplier(req.user.userId, body);
  }

  @Get('materials')
  listMaterials(@Query('page') page = '1', @Query('pageSize') pageSize = '20') {
    return this.masters.listMaterials(Number(page), Number(pageSize));
  }

  @Post('materials')
  createMaterial(@Req() req: { user: { userId: string } }, @Body() body: CreateMaterialDto) {
    return this.masters.createMaterial(req.user.userId, body);
  }

  @Get('processes')
  listProcesses(@Query('page') page = '1', @Query('pageSize') pageSize = '20') {
    return this.masters.listProcesses(Number(page), Number(pageSize));
  }

  @Post('processes')
  createProcess(@Req() req: { user: { userId: string } }, @Body() body: CreateProcessDto) {
    return this.masters.createProcess(req.user.userId, body);
  }

  @Get('machines')
  listMachines(@Query('page') page = '1', @Query('pageSize') pageSize = '20') {
    return this.masters.listMachines(Number(page), Number(pageSize));
  }

  @Post('machines')
  createMachine(@Req() req: { user: { userId: string } }, @Body() body: CreateMachineDto) {
    return this.masters.createMachine(req.user.userId, body);
  }
}
