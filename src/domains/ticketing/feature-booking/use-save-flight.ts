import { useMutation } from '@tanstack/react-query';
import { toast } from 'sonner';

import { queryClient } from '../../shared/util-common/query-client';
import { flightQuery, saveFlight } from '../data/flight-client';

export function useSaveFlight() {
  return useMutation({
    mutationFn: saveFlight,
    onSuccess: (_saved, flight) => {
      queryClient.setQueryData(flightQuery(flight.id).queryKey, flight);
      void queryClient.invalidateQueries({ queryKey: ['flights', 'search'] });
      toast.success('Flight updated successfully');
    },
    onError: () => toast.error('Failed to update flight'),
  });
}
