import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-900 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objVenue = defineObject({
  apiName: "Venue",
  displayName: "Venue",
  pluralDisplayName: "Venues",
  description: "A performing-arts venue or rehearsal space managed by the coordination system.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    venueName: str(),
    capacity: int(),
    isRehearsalSpace: bool(),
    lastInspectedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBooking = defineObject({
  apiName: "Booking",
  displayName: "Booking",
  pluralDisplayName: "Bookings",
  description: "A scheduled reservation of a venue or rehearsal space for a production or event.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    bookingCode: str(),
    startTime: ts(),
    endTime: ts(),
    status: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPerformerSchedule = defineObject({
  apiName: "PerformerSchedule",
  displayName: "Performer Schedule",
  pluralDisplayName: "Performer Schedules",
  description: "Administrative coordination record for a performer's call times and rehearsal logistics.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    performerName: str(),
    callTime: ts(),
    rehearsalRoom: str(),
    isConfirmed: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSupplyOrder = defineObject({
  apiName: "SupplyOrder",
  displayName: "Supply Order",
  pluralDisplayName: "Supply Orders",
  description: "Non-creative consumables supply coordination record for front-of-house, office, or cleaning supplies.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    orderCode: str(),
    category: str(),
    quantity: int(),
    unitCost: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBoxOfficeLog = defineObject({
  apiName: "BoxOfficeLog",
  displayName: "Box Office Log",
  pluralDisplayName: "Box Office Logs",
  description: "Operational logistics record for box-office and ticketing operations.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    shiftDate: ts(),
    ticketsIssued: int(),
    ticketsRefunded: int(),
    isReconciled: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSafetyFlag = defineObject({
  apiName: "SafetyFlag",
  displayName: "Safety Flag",
  pluralDisplayName: "Safety Flags",
  description: "Facility or crowd-safety concern flag raised by venue operations staff.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    flagType: str(),
    severity: str(),
    raisedAt: ts(),
    isResolved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkVenueBookings = defineLink({
  apiName: "venueBookings",
  one: {
    object: objVenue,
    metadata: {
      apiName: "bookings",
      displayName: "bookings",
      pluralDisplayName: "bookings",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBooking,
    metadata: {
      apiName: "venue",
      displayName: "venue",
      pluralDisplayName: "venue",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkBookingPerformerSchedules = defineLink({
  apiName: "bookingPerformerSchedules",
  one: {
    object: objBooking,
    metadata: {
      apiName: "performerSchedules",
      displayName: "performerSchedules",
      pluralDisplayName: "performerSchedules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPerformerSchedule,
    metadata: {
      apiName: "booking",
      displayName: "booking",
      pluralDisplayName: "booking",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkVenueSupplyOrders = defineLink({
  apiName: "venueSupplyOrders",
  one: {
    object: objVenue,
    metadata: {
      apiName: "supplyOrders",
      displayName: "supplyOrders",
      pluralDisplayName: "supplyOrders",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSupplyOrder,
    metadata: {
      apiName: "venue",
      displayName: "venue",
      pluralDisplayName: "venue",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkVenueSafetyFlags = defineLink({
  apiName: "venueSafetyFlags",
  one: {
    object: objVenue,
    metadata: {
      apiName: "safetyFlags",
      displayName: "safetyFlags",
      pluralDisplayName: "safetyFlags",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSafetyFlag,
    metadata: {
      apiName: "venue",
      displayName: "venue",
      pluralDisplayName: "venue",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkBookingBoxOfficeLogs = defineLink({
  apiName: "bookingBoxOfficeLogs",
  one: {
    object: objBooking,
    metadata: {
      apiName: "boxOfficeLogs",
      displayName: "boxOfficeLogs",
      pluralDisplayName: "boxOfficeLogs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBoxOfficeLog,
    metadata: {
      apiName: "booking",
      displayName: "booking",
      pluralDisplayName: "booking",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionCreateVenueBooking = defineCreateObjectAction({
  objectType: objBooking,
  apiName: "create-venue-booking",
  displayName: "Create Venue Booking",
  description: "Creates a new booking record for a venue or rehearsal space with specified time window and status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    bookingCode: reqStr(),
    startTime: reqTs(),
    endTime: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionConfirmPerformerSchedule = defineCreateObjectAction({
  objectType: objPerformerSchedule,
  apiName: "confirm-performer-schedule",
  displayName: "Confirm Performer Schedule",
  description: "Marks a performer schedule record as confirmed, recording the performer's attendance acceptance.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    performerName: reqStr(),
    callTime: reqTs(),
    rehearsalRoom: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRaiseSafetyFlag = defineCreateObjectAction({
  objectType: objSafetyFlag,
  apiName: "raise-safety-flag",
  displayName: "Raise Safety Flag",
  description: "Creates a new facility or crowd-safety concern flag with specified type and severity for escalation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    flagType: reqStr(),
    severity: reqStr(),
    raisedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionReconcileBoxOfficeShift = defineCreateObjectAction({
  objectType: objBoxOfficeLog,
  apiName: "reconcile-box-office-shift",
  displayName: "Reconcile Box Office Shift",
  description: "Marks a box-office shift log as financially reconciled after end-of-shift tallying.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    shiftDate: reqTs(),
    ticketsIssued: reqInt(),
    ticketsRefunded: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPlaceSupplyOrder = defineCreateObjectAction({
  objectType: objSupplyOrder,
  apiName: "place-supply-order",
  displayName: "Place Supply Order",
  description: "Creates a new non-creative consumables supply order with category, quantity, and cost details.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    orderCode: reqStr(),
    category: reqStr(),
    quantity: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
