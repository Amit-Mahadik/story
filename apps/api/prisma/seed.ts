import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  const adminRole = await prisma.role.upsert({
    where: { name: 'Admin' },
    update: {},
    create: { name: 'Admin' }
  });

  const managerRole = await prisma.role.upsert({
    where: { name: 'Manager' },
    update: {},
    create: { name: 'Manager' }
  });

  const permissions = await prisma.permission.createMany({
    data: [
      { key: 'ESTIMATE_OVERRIDE', name: 'Override estimate fields' },
      { key: 'APPROVAL_APPROVE', name: 'Approve documents' },
      { key: 'ENQUIRY_CREATE', name: 'Create enquiry' }
    ],
    skipDuplicates: true
  });

  const permissionRows = await prisma.permission.findMany();
  await Promise.all(
    permissionRows.map((permission) =>
      prisma.rolePermission.upsert({
        where: {
          roleId_permissionId: {
            roleId: adminRole.id,
            permissionId: permission.id
          }
        },
        update: {},
        create: { roleId: adminRole.id, permissionId: permission.id }
      })
    )
  );

  await prisma.rolePermission.upsert({
    where: {
      roleId_permissionId: {
        roleId: managerRole.id,
        permissionId: permissionRows.find((p) => p.key === 'APPROVAL_APPROVE')!.id
      }
    },
    update: {},
    create: {
      roleId: managerRole.id,
      permissionId: permissionRows.find((p) => p.key === 'APPROVAL_APPROVE')!.id
    }
  });

  const password = await bcrypt.hash('printops123', 10);
  const admin = await prisma.user.upsert({
    where: { email: 'admin@printops.local' },
    update: {},
    create: { email: 'admin@printops.local', name: 'PrintOps Admin', password }
  });

  await prisma.userRole.upsert({
    where: {
      userId_roleId: { userId: admin.id, roleId: adminRole.id }
    },
    update: {},
    create: { userId: admin.id, roleId: adminRole.id }
  });

  await prisma.approvalPolicy.upsert({
    where: { id: 'default-policy' },
    update: {},
    create: {
      id: 'default-policy',
      name: 'Default Approval Policy',
      entity: 'Estimate',
      thresholds: {
        maxAutoApprove: 5000,
        roleForApproval: 'Manager'
      }
    }
  });

  const profile = await prisma.costingProfile.create({
    data: {
      name: 'Standard',
      version: 1,
      status: 'ACTIVE',
      rules: {
        create: [
          {
            ruleKey: 'MATERIAL_BASIC',
            ruleJson: {
              id: 'material-basic',
              type: 'MATERIAL',
              when: 'qty > 0',
              compute: [
                { target: 'materialCost', formula: 'qty * materialRate' }
              ]
            }
          },
          {
            ruleKey: 'PROCESS_PRESS',
            ruleJson: {
              id: 'process-press',
              type: 'PROCESS',
              when: 'qty > 0',
              compute: [
                { target: 'pressCost', formula: 'qty * processRate' }
              ]
            }
          },
          {
            ruleKey: 'FREIGHT_STANDARD',
            ruleJson: {
              id: 'freight-standard',
              type: 'FREIGHT',
              when: 'qty > 0',
              compute: [
                { target: 'freightCost', formula: 'max(50, qty * 0.1)' }
              ]
            }
          },
          {
            ruleKey: 'MARGIN_STANDARD',
            ruleJson: {
              id: 'margin-standard',
              type: 'MARGIN',
              when: 'subtotal > 0',
              compute: [
                { target: 'marginAmount', formula: 'subtotal * 0.2' }
              ]
            }
          }
        ]
      }
    }
  });

  await prisma.customer.create({
    data: { name: 'Acme Packaging', email: 'contact@acme.local' }
  });

  await prisma.material.create({
    data: { name: 'Art Paper 300gsm', unit: 'sheet', rate: 0.5 }
  });

  await prisma.process.create({
    data: { name: 'Offset Printing', rate: 0.2 }
  });

  await prisma.machine.create({
    data: { name: 'Heidelberg XL', capability: 'B1' }
  });

  console.log('Seed complete', { profile: profile.id });
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
