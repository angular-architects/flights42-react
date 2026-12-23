import { useFlightStore } from '../data/flight-store';
import { FlightCard } from '../ui/flight-card';
import { HotelCard } from '../ui/hotel-card';
import type { TravelPlan } from './travel-plan';
import styles from './travel-planner-page.module.css';
import { TravelRequestForm } from './travel-request-form';
import { TravelWorkflowProgress } from './travel-workflow-progress';
import { useTravelPlanner } from './use-travel-planner';

export function TravelPlannerPage() {
  const { plan, messages, isRunning, submit, stop } = useTravelPlanner();

  return (
    <>
      <h1>Travel Planner</h1>
      <TravelRequestForm
        isRunning={isRunning}
        onSubmit={submit}
        onStop={stop}
      />
      <TravelWorkflowProgress
        messages={messages}
        isRunning={isRunning}
        hasPlan={plan.flights.length > 0 || plan.hotels.length > 0}
      />
      <TravelPlanOverview plan={plan} />
    </>
  );
}

interface TravelPlanOverviewProps {
  plan: TravelPlan;
}

function TravelPlanOverview({ plan }: TravelPlanOverviewProps) {
  const { basket, updateBasket } = useFlightStore();
  const { summary, flights, hotels } = plan;

  return (
    <section className={styles.plannerOutput}>
      {summary && (
        <div className={`${styles.plannerTile} ${styles.summary}`}>
          <p>{summary}</p>
        </div>
      )}
      <div
        className={
          hotels.length > 0
            ? `${styles.tripGrid} ${styles.withHotels}`
            : styles.tripGrid
        }>
        <div className={styles.flightsStack}>
          {flights.map((flight) => (
            <div key={flight.id} className={styles.flightCell}>
              <FlightCard
                item={flight}
                selected={basket[flight.id]}
                onSelectedChange={(selected) =>
                  updateBasket(flight.id, selected)
                }
              />
            </div>
          ))}
        </div>
        <div className={styles.hotelStack}>
          {hotels.map((hotel) => (
            <HotelCard key={`${hotel.city}-${hotel.id}`} hotel={hotel} />
          ))}
        </div>
      </div>
    </section>
  );
}
