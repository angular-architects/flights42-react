import { z } from 'zod';

import { createWidget } from '../../shared/util-copilotkit/agent-tool';

const destinationInfoSchema = z.object({
  city: z.string().describe('Destination city.'),
  country: z.string().describe('Country the city is located in.'),
  summary: z
    .string()
    .describe('One or two sentences describing the destination.'),
  highlights: z
    .array(z.string())
    .max(4)
    .describe('Up to four short highlights: sights, food, practical tips.'),
});

type DestinationInfoCardProps = Partial<z.infer<typeof destinationInfoSchema>>;

function DestinationInfoCard({
  city,
  country,
  summary,
  highlights = [],
}: DestinationInfoCardProps) {
  return (
    <div className="card">
      <div className="card-body">
        <h2 className="card-title">{city}</h2>
        <p className="muted">{country}</p>
        <p>{summary}</p>
        <ul>
          {highlights.map((highlight) => (
            <li key={highlight}>{highlight}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export const destinationInfoCard = createWidget({
  name: 'destinationInfoCard',
  description: `
    Shows a compact info card about a destination city: country, a short
    summary and up to four highlights (sights, food, practical tips).
    Use it when the user asks what a destination is like or wants tips for a
    city they fly to. Fill the card from your own knowledge; it needs no data
    from any other tool.
  `,
  parameters: destinationInfoSchema,
  component: DestinationInfoCard,
});
