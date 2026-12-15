export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-900" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-900-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.venueadminops" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic900" as const;
export const ONTOLOGY_DISPLAY_NAME = "Performing Arts Venue Operations Coordination" as const;
export const ONTOLOGY_SUMMARY = "Ontology for coordinating back-office administrative operations of performing-arts venues and production companies, covering booking, performer logistics, supply coordination, box-office operations, a" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/venue-admin-ops-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "Venue": "entityId",
  "Booking": "entityId",
  "PerformerSchedule": "entityId",
  "SupplyOrder": "entityId",
  "BoxOfficeLog": "entityId",
  "SafetyFlag": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "create-venue-booking": {
    "objectType": "Booking",
    "primaryKey": "entityId"
  },
  "confirm-performer-schedule": {
    "objectType": "PerformerSchedule",
    "primaryKey": "entityId"
  },
  "raise-safety-flag": {
    "objectType": "SafetyFlag",
    "primaryKey": "entityId"
  },
  "reconcile-box-office-shift": {
    "objectType": "BoxOfficeLog",
    "primaryKey": "entityId"
  },
  "place-supply-order": {
    "objectType": "SupplyOrder",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
