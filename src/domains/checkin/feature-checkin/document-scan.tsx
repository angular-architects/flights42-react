import { type ChangeEvent, useRef, useState } from 'react';

import { WaitIndicator } from '../../shared/ui-assistant/wait-indicator';
import styles from './checkin-page.module.css';
import type { ScanStatus } from './use-checkin-scan';

const statusLines: Record<ScanStatus, string> = {
  idle: '',
  uploading: 'Preparing image...',
  analyzing: 'Analyzing document...',
  filled: 'Fields prefilled - please review.',
  error: 'The ticket could not be analyzed.',
};

interface Preview {
  name: string;
  url: string;
}

interface DocumentScanProps {
  status: ScanStatus;
  onSelect: (file: File) => void;
}

export function DocumentScan({ status, onSelect }: DocumentScanProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [preview, setPreview] = useState<Preview | null>(null);

  function selectFile(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) {
      return;
    }
    if (preview) {
      URL.revokeObjectURL(preview.url);
    }
    setPreview({ name: file.name, url: URL.createObjectURL(file) });
    onSelect(file);
    event.target.value = '';
  }

  return (
    <section className={styles.upload}>
      <span className={styles.uploadLabel}>Scan ticket/ID</span>
      <button
        type="button"
        className="btn-primary"
        onClick={() => inputRef.current?.click()}>
        Select Document
      </button>
      <span className={styles.uploadFilename}>
        {preview?.name ?? 'No document selected'}
      </span>
      <input
        ref={inputRef}
        type="file"
        aria-label="Ticket or ID document"
        accept="image/png,image/jpeg"
        hidden
        onChange={selectFile}
      />
      {status !== 'idle' && (
        <p className={styles.uploadStatus} role="status">
          {statusLines[status]}
          {status === 'analyzing' && <WaitIndicator />}
        </p>
      )}
      {preview && (
        <div className={styles.preview}>
          <img
            className={styles.previewImage}
            src={preview.url}
            alt="Uploaded document preview"
          />
        </div>
      )}
    </section>
  );
}
