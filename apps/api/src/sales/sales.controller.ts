import { Body, Controller, Get, Param, Post, Query, Req, UseGuards } from '@nestjs/common';
import { IsArray, IsNumber, IsObject, IsString, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';
import { JwtAuthGuard } from '../rbac/jwt-auth.guard';
import { SalesService } from './sales.service';

class VariantDto {
  @IsNumber()
  quantity!: number;

  @IsObject()
  specs!: Record<string, unknown>;
}

class ItemDto {
  @IsString()
  name!: string;

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => VariantDto)
  variants!: VariantDto[];
}

class CreateEnquiryDto {
  @IsString()
  customerId!: string;

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => ItemDto)
  items!: ItemDto[];
}

@Controller('sales/enquiries')
@UseGuards(JwtAuthGuard)
export class SalesController {
  constructor(private sales: SalesService) {}

  @Get()
  list(@Query('page') page = '1', @Query('pageSize') pageSize = '20') {
    return this.sales.listEnquiries(Number(page), Number(pageSize));
  }

  @Post()
  create(@Req() req: { user: { userId: string } }, @Body() body: CreateEnquiryDto) {
    return this.sales.createEnquiry(req.user.userId, body);
  }

  @Post(':id/request-estimate')
  requestEstimate(@Req() req: { user: { userId: string } }, @Param('id') id: string) {
    return this.sales.requestEstimate(req.user.userId, id);
  }
}
