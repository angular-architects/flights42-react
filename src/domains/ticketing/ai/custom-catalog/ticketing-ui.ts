import { createGenerativeUI } from '@copilotkit/react-core/generative-ui';

import { TICKETING_CATALOG_ID } from '../../../../a2ui-catalog/catalog-id';
import {
  checkInDescription,
  checkInSchema,
} from '../../../../a2ui-catalog/check-in-schema';
import {
  ticketWidgetDescription,
  ticketWidgetSchema,
} from '../../../../a2ui-catalog/ticket-widget-schema';
import { basicUI } from '../../../shared/util-copilotkit/basic-ui';
import { TicketWidget } from './ticket-widget';

export const ticketingUI = createGenerativeUI({
  id: TICKETING_CATALOG_ID,
  extends: [basicUI],
  functions: {
    checkIn: {
      parameters: checkInSchema,
      description: checkInDescription,
    },
  },
  components: {
    TicketWidget: {
      props: ticketWidgetSchema,
      description: ticketWidgetDescription,
      component: TicketWidget,
    },
  },
});
