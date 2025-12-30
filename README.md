# PrintOps ERP/MIS

PrintOps is a modular monolith ERP/MIS platform for printing and packaging production.

## Stack
- Backend: Node.js + TypeScript + NestJS
- ORM: Prisma
- DB: PostgreSQL
- Auth: JWT + Refresh + RBAC guards
- Events: Nest EventEmitter
- Frontend: Next.js + TypeScript + Tailwind

## Local setup

```bash
cp .env.example .env
npm install
npm run prisma:generate
npm run prisma:migrate
npm run seed
npm run dev
```

## Docker compose

```bash
docker compose up --build
```

## API usage examples

```bash
# Login
curl -X POST http://localhost:4000/v1/auth/login \
  -H 'Content-Type: application/json' \
  -d '{"email":"admin@printops.local","password":"printops123"}'

# Create enquiry
curl -X POST http://localhost:4000/v1/sales/enquiries \
  -H 'Content-Type: application/json' \
  -H 'Authorization: Bearer <access_token>' \
  -d '{"customerId":"<customer_id>","items":[{"name":"Carton","variants":[{"quantity":1000,"specs":{"size":"A4"}}]}]}'

# Create estimate from enquiry
curl -X POST http://localhost:4000/v1/estimates/from-enquiry/<enquiry_id> \
  -H 'Authorization: Bearer <access_token>'

# Submit estimate for approval
curl -X POST http://localhost:4000/v1/estimates/<estimate_id>/submit \
  -H 'Authorization: Bearer <access_token>'
```
