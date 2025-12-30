import { Body, Controller, Get, Param, Post, Query, Req, UseGuards } from '@nestjs/common';
import { IsObject, IsOptional, IsString } from 'class-validator';
import { JwtAuthGuard } from '../rbac/jwt-auth.guard';
import { Permissions } from '../rbac/permissions.decorator';
import { PermissionsGuard } from '../rbac/permissions.guard';
import { EstimationService } from './estimation.service';

class OverrideDto {
  @IsObject()
  overrides!: Record<string, number>;

  @IsString()
  reason!: string;
}

class RejectDto {
  @IsString()
  reason!: string;
}

@Controller('estimates')
@UseGuards(JwtAuthGuard)
export class EstimationController {
  constructor(private estimation: EstimationService) {}

  @Get()
  list(@Query('page') page = '1', @Query('pageSize') pageSize = '20') {
    return this.estimation.listEstimates(Number(page), Number(pageSize));
  }

  @Post('from-enquiry/:enquiryId')
  createFromEnquiry(@Req() req: { user: { userId: string } }, @Param('enquiryId') enquiryId: string) {
    return this.estimation.createFromEnquiry(req.user.userId, enquiryId);
  }

  @UseGuards(PermissionsGuard)
  @Permissions('ESTIMATE_OVERRIDE')
  @Post(':id/override')
  applyOverride(@Req() req: { user: { userId: string } }, @Param('id') id: string, @Body() body: OverrideDto) {
    return this.estimation.applyOverride(req.user.userId, id, body.overrides, body.reason);
  }

  @Post(':id/submit')
  submit(@Req() req: { user: { userId: string } }, @Param('id') id: string) {
    return this.estimation.submit(req.user.userId, id);
  }

  @Post(':id/approve')
  approve(@Req() req: { user: { userId: string } }, @Param('id') id: string) {
    return this.estimation.approve(req.user.userId, id);
  }

  @Post(':id/reject')
  reject(@Req() req: { user: { userId: string } }, @Param('id') id: string, @Body() body: RejectDto) {
    return this.estimation.reject(req.user.userId, id, body.reason);
  }
}
