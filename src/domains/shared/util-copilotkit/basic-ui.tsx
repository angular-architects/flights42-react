import {
  createGenerativeUI,
  standardUI,
} from '@copilotkit/react-core/generative-ui';
import { basicCatalog } from '@standard_ui/a2ui';
import type { ReactNode } from 'react';
import { z } from 'zod';

import { Markdown } from '../ui-common/markdown';
import styles from './basic-ui.module.css';

const basicTextSchema = z.object({
  text: z.coerce.string().default(''),
  variant: z.enum(['body', 'caption']).optional(),
  weight: z.number().optional(),
});

const basicButtonSchema = z.object({
  variant: z.enum(['default', 'primary', 'borderless']).optional(),
  weight: z.number().optional(),
  checks: z.array(z.any()).optional(),
  value: z.any().optional(),
});

type BasicTextProps = z.infer<typeof basicTextSchema>;

type BasicButtonProps = z.infer<typeof basicButtonSchema> & {
  child: ReactNode;
  action?: (args: object) => void;
};

function BasicText({ text, variant, weight }: BasicTextProps) {
  return (
    <div
      className={variant === 'caption' ? styles.caption : undefined}
      style={{ flexGrow: weight }}>
      <Markdown>{text}</Markdown>
    </div>
  );
}

function BasicButton({
  child,
  variant,
  weight,
  checks = [],
  action,
}: BasicButtonProps) {
  const failedCheck = checks.find((check) => check.condition === false);
  return (
    <button
      type="button"
      className={variant === 'primary' ? 'btn-primary' : styles.button}
      style={{ flexGrow: weight }}
      disabled={Boolean(failedCheck)}
      title={failedCheck?.message}
      onClick={() => action?.({})}>
      {child}
    </button>
  );
}

export const basicUI = createGenerativeUI({
  id: basicCatalog.catalogId,
  extends: [standardUI.omit(['Text', 'Button'])],
  components: {
    Text: {
      props: basicTextSchema,
      description: 'Displays Markdown text.',
      component: BasicText,
    },
    Button: {
      props: basicButtonSchema,
      slots: { child: 'single' },
      events: { action: { parameters: z.object({}) } },
      description: 'Triggers an action.',
      component: BasicButton,
    },
  },
});
