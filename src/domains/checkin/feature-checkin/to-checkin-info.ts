import { type CheckinInfo, initCheckinInfo } from '../data/checkin-info';
import type { TicketInfo } from '../data/ticket-info';

export function toCheckinInfo(
  ticket: TicketInfo,
  ticketId: string | null,
): CheckinInfo {
  const { passenger } = initCheckinInfo;
  const { passport } = passenger;
  const found = ticket.passenger;
  const email = found?.email === 'unknown' ? '' : found?.email;

  return {
    ...initCheckinInfo,
    ticketId: ticket.ticketId || ticketId || initCheckinInfo.ticketId,
    passenger: {
      ...passenger,
      firstName: found?.firstName || passenger.firstName,
      lastName: found?.lastName || passenger.lastName,
      email: email || passenger.email,
      passport: { ...passport, ...found?.passport },
    },
  };
}
