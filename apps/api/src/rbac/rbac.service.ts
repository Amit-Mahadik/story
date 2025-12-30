import { Injectable } from '@nestjs/common';
import { PrismaService } from '../common/prisma.service';

@Injectable()
export class RbacService {
  constructor(private prisma: PrismaService) {}

  async userHasPermissions(userId: string, permissions: string[]) {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
      include: {
        roles: {
          include: { role: { include: { permissions: { include: { permission: true } } } } }
        }
      }
    });
    if (!user) {
      return false;
    }
    const userPermissions = new Set(
      user.roles.flatMap((role) => role.role.permissions.map((p) => p.permission.key))
    );
    return permissions.every((permission) => userPermissions.has(permission));
  }
}
