export const REGISTRATION_EVENTS_EXCHANGE = "registration.events";
export const REGISTRATION_EVENT_ROUTING_KEY = {
  REQUESTED: "registration.requested",
  RESULT: "registration.result",
} as const;

export type RegistrationRequestedEvent = {
  userId: string;
  username: string;
  email?: string;
  inviteCode?: string;
};

export type RegistrationResultEvent = {
  userId: string;
  outcome:
    | { status: "created" }
    | { status: "rejected"; code: number; details: string };
};
