export type DomainEvent = {
  eventId: string;
  eventType: string;
  occurredAt: string;
  orgId: string | null;
  actor: { userId: string; role: string | null };
  entity: { type: string; id: string; number?: string | null };
  correlationId?: string | null;
  data: Record<string, unknown>;
};

export const DomainEventTypes = {
  EnquiryCreated: 'Sales.EnquiryCreated',
  EstimateRequested: 'Sales.EstimateRequested',
  QuotationCreated: 'Sales.QuotationCreated',
  QuotationSent: 'Sales.QuotationSent',
  QuotationCustomerAccepted: 'Sales.QuotationCustomerAccepted',
  JobReleasedToProduction: 'Sales.JobReleasedToProduction',
  EstimateAutoCalculated: 'Estimation.EstimateAutoCalculated',
  EstimateOverrideApplied: 'Estimation.EstimateOverrideApplied',
  EstimateSubmittedForApproval: 'Estimation.EstimateSubmittedForApproval',
  EstimateApproved: 'Estimation.EstimateApproved',
  EstimateRejected: 'Estimation.EstimateRejected',
  JobPlanChanged: 'Production.JobPlanChanged',
  JobPlanSubmittedForApproval: 'Production.JobPlanSubmittedForApproval',
  JobCardGenerated: 'Production.JobCardGenerated',
  MaterialRequestCreated: 'Inventory.MaterialRequestCreated',
  MaterialIssued: 'Inventory.MaterialIssued',
  MaterialConsumptionRecorded: 'Inventory.MaterialConsumptionRecorded',
  StockLevelChanged: 'Inventory.StockLevelChanged',
  PurchaseRequestCreated: 'Purchase.PurchaseRequestCreated',
  RFQCreated: 'Purchase.RFQCreated',
  PurchaseOrderCreated: 'Purchase.PurchaseOrderCreated',
  GoodsReceiptCreated: 'Purchase.GoodsReceiptCreated',
  DeliveryNoteCreated: 'Delivery.DeliveryNoteCreated',
  InvoiceCreated: 'Invoice.InvoiceCreated',
  ApprovalTaskCreated: 'Cross.ApprovalTaskCreated',
  AuditLogWritten: 'Cross.AuditLogWritten',
  NotificationRequested: 'Cross.NotificationRequested'
} as const;

export type ApprovalStatus = 'DRAFT' | 'SUBMITTED' | 'APPROVED' | 'REJECTED' | 'CANCELLED';

export type RuleType = 'MATERIAL' | 'PROCESS' | 'FREIGHT' | 'MARGIN' | 'CONSTRAINT';

export type CostingRule = {
  id: string;
  type: RuleType;
  when?: string;
  compute: Array<{ target: string; formula: string }>;
};
