import { Injectable } from '@nestjs/common';
import { PrismaService } from '../common/prisma.service';
import { AuditService } from '../audit/audit.service';

@Injectable()
export class MastersService {
  constructor(private prisma: PrismaService, private audit: AuditService) {}

  listCustomers(page: number, pageSize: number) {
    return this.prisma.customer.findMany({
      skip: (page - 1) * pageSize,
      take: pageSize
    });
  }

  async createCustomer(actorId: string, data: { name: string; email?: string; phone?: string; address?: string }) {
    const customer = await this.prisma.customer.create({ data });
    await this.audit.write(actorId, 'CREATE', 'Customer', customer.id, data);
    return customer;
  }

  listSuppliers(page: number, pageSize: number) {
    return this.prisma.supplier.findMany({
      skip: (page - 1) * pageSize,
      take: pageSize
    });
  }

  async createSupplier(actorId: string, data: { name: string; email?: string; phone?: string }) {
    const supplier = await this.prisma.supplier.create({ data });
    await this.audit.write(actorId, 'CREATE', 'Supplier', supplier.id, data);
    return supplier;
  }

  listMaterials(page: number, pageSize: number) {
    return this.prisma.material.findMany({
      skip: (page - 1) * pageSize,
      take: pageSize
    });
  }

  async createMaterial(actorId: string, data: { name: string; unit: string; rate: number }) {
    const material = await this.prisma.material.create({ data });
    await this.audit.write(actorId, 'CREATE', 'Material', material.id, data);
    return material;
  }

  listProcesses(page: number, pageSize: number) {
    return this.prisma.process.findMany({
      skip: (page - 1) * pageSize,
      take: pageSize
    });
  }

  async createProcess(actorId: string, data: { name: string; rate: number }) {
    const process = await this.prisma.process.create({ data });
    await this.audit.write(actorId, 'CREATE', 'Process', process.id, data);
    return process;
  }

  listMachines(page: number, pageSize: number) {
    return this.prisma.machine.findMany({
      skip: (page - 1) * pageSize,
      take: pageSize
    });
  }

  async createMachine(actorId: string, data: { name: string; capability?: string }) {
    const machine = await this.prisma.machine.create({ data });
    await this.audit.write(actorId, 'CREATE', 'Machine', machine.id, data);
    return machine;
  }
}
