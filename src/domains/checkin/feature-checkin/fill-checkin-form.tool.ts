import { createTool } from '../../shared/util-copilotkit/agent-tool';
import { type TicketInfo, ticketInfoSchema } from '../data/ticket-info';

export function createFillCheckinFormTool(
  onExtracted: (ticket: TicketInfo) => void,
) {
  return createTool({
    name: 'fillCheckinForm',
    description: `
Fills the on-screen check-in form with the fields you extracted from the
uploaded ticket image. Only include fields that are clearly legible —
omit a field entirely if you are not sure. The form is also editable
manually, so the user will confirm the values before submitting.
`.trim(),
    parameters: ticketInfoSchema,
    handler: async (ticket) => {
      onExtracted(ticket);
      return { ok: true };
    },
  });
}
