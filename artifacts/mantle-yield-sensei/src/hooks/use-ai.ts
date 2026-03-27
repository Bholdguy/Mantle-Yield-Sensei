import { useSendChatMessage } from "@workspace/api-client-react";

export function useChat() {
  return useSendChatMessage();
}
