import { Injectable } from '@nestjs/common';
import { PrismaService } from '../common/prisma.service';
import bcrypt from 'bcrypt';

@Injectable()
export class UsersService {
  constructor(private prisma: PrismaService) {}

  async findByEmail(email: string) {
    return this.prisma.user.findUnique({
      where: { email },
      include: { roles: { include: { role: true } } }
    });
  }

  async list() {
    return this.prisma.user.findMany({
      include: { roles: { include: { role: true } } }
    });
  }

  async create(data: { email: string; name: string; password: string }) {
    const hashed = await bcrypt.hash(data.password, 10);
    return this.prisma.user.create({
      data: { email: data.email, name: data.name, password: hashed }
    });
  }
}
