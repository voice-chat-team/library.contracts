import { join } from "path";

export const PROTO_PATHS = {
  AUTH: join(__dirname, "../../proto/auth.proto"),
  USER: join(__dirname, "../../proto/user.proto"),
  GUILDS: join(__dirname, "../../proto/guilds.proto"),
  INVITATION: join(__dirname, "../../proto/invitation.proto"),
  NOTIFICATION: join(__dirname, "../../proto/notification.proto"),
  MESSAGES: join(__dirname, "../../proto/messages.proto"),
  VOICE: join(__dirname, "../../proto/voice.proto"),
  BOARDS: join(__dirname, "../../proto/boards.proto"),
  FILES: join(__dirname, "../../proto/files.proto"),
  FRIENDS: join(__dirname, "../../proto/friends.proto"),
} as const;
