/**
 * useChat — thin wrapper around the generated API mutation hook.
 *
 * Calling the hook returns a React Query mutation object. Invoke
 * `mutateAsync({ message, history })` to send a message to the AI route
 * and receive a structured strategy response including narrative text,
 * an optional flow diagram, and an optional strategy card.
 */
import { useSendChatMessage } from "@workspace/api-client-react";

export function useChat() {
  return useSendChatMessage();
}
