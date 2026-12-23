import type { z } from 'zod';

import styles from './field-meta-data.module.css';

interface FieldMetaDataProps {
  schema: z.ZodString;
}

export function FieldMetaData({ schema }: FieldMetaDataProps) {
  const minLength = schema.minLength ?? 0;
  const maxLength = schema.maxLength ?? 30;
  const isCity = schema.meta()?.isCity === true;

  return (
    <>
      {minLength > 0 && <span className={styles.info}>*</span>}
      <span className={styles.info}>
        ({minLength}..{maxLength})
      </span>
      {isCity && <span className={styles.info}>City</span>}
    </>
  );
}
