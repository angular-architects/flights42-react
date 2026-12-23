import { useEffect, useReducer } from 'react';

import { findLuggage } from '../data/luggage-client';
import { LuggageCard } from './luggage-card';
import { initialLuggageState, luggageReducer } from './luggage-reducer';

export function LuggageOverview() {
  const [state, dispatch] = useReducer(luggageReducer, initialLuggageState);

  useEffect(() => {
    findLuggage().then(
      (luggage) => dispatch({ type: 'loadSucceeded', luggage }),
      (error) => dispatch({ type: 'loadFailed', error: String(error) }),
    );
  }, []);

  return (
    <>
      <h1>Luggage</h1>
      {state.isLoading && <p>Loading ...</p>}
      {state.error && <p className="error-msg">{state.error}</p>}

      <div className="card-stack">
        {state.luggage.map((item) => (
          <LuggageCard
            key={item.id}
            item={item}
            selected={state.selected[item.id]}
            onSelectedChange={(selected) =>
              dispatch({
                type: 'selectionChanged',
                luggageId: item.id,
                selected,
              })
            }
            footer="Your luggage is in the best hands!">
            <p>Full Id: LUGGAGE-0815-4711-{item.id}</p>
          </LuggageCard>
        ))}
      </div>
    </>
  );
}
