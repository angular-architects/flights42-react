import { zodResolver } from '@hookform/resolvers/zod';
import { useState } from 'react';
import { useForm, useFormState } from 'react-hook-form';
import { useNavigate, useSearchParams } from 'react-router';

import { Modal } from '../../shared/ui-common/modal';
import { FieldError } from '../../shared/ui-forms/field-error';
import styles from './checkin-page.module.css';
import { checkinSchema } from './checkin-schema';
import { DocumentScan } from './document-scan';
import { toCheckinInfo } from './to-checkin-info';
import { useCheckinScan } from './use-checkin-scan';

export function CheckinPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { status, ticket, analyze } = useCheckinScan();
  const [isCheckedIn, setIsCheckedIn] = useState(false);

  const { register, control, handleSubmit } = useForm({
    resolver: zodResolver(checkinSchema),
    values: toCheckinInfo(ticket, searchParams.get('ticketId')),
    mode: 'onChange',
  });
  const { errors } = useFormState({ control });
  const hasErrors = Object.keys(errors).length > 0;

  return (
    <>
      <h1>Check-in</h1>
      <div className={styles.checkinLayout}>
        <form
          className={styles.form}
          onSubmit={handleSubmit(() => setIsCheckedIn(true))}>
          {hasErrors && (
            <div className="error-msg">
              Please correct the validation errors!
            </div>
          )}
          <div>
            <label htmlFor="ticketId">Ticket Id</label>
            <input id="ticketId" {...register('ticketId')} />
            <FieldError control={control} name="ticketId" />
          </div>

          <fieldset>
            <div className={styles.nameFields}>
              <div>
                <label htmlFor="firstName">First Name</label>
                <input id="firstName" {...register('passenger.firstName')} />
              </div>
              <div>
                <label htmlFor="lastName">Last Name</label>
                <input id="lastName" {...register('passenger.lastName')} />
              </div>
            </div>
            <div className={styles.contactFieldsRow}>
              <div>
                <label htmlFor="email">Email Address</label>
                <input id="email" {...register('passenger.email')} />
                <div className={styles.emailHint}>
                  We send the ticket to this address
                </div>
              </div>
              <div>
                <label htmlFor="phoneNumber">Phone</label>
                <input
                  id="phoneNumber"
                  {...register('passenger.phoneNumber')}
                />
                <FieldError control={control} name="passenger.phoneNumber" />
              </div>
            </div>
            <div className={styles.passportFields}>
              <div>
                <label htmlFor="passportNumber">Passport Number</label>
                <input
                  id="passportNumber"
                  {...register('passenger.passport.passportNumber')}
                />
              </div>
              <div>
                <label htmlFor="issuedOn">Issued on</label>
                <input
                  id="issuedOn"
                  {...register('passenger.passport.issuedOn')}
                />
              </div>
              <div>
                <label htmlFor="validUntil">Valid until</label>
                <input
                  id="validUntil"
                  {...register('passenger.passport.validUntil')}
                />
              </div>
              <div>
                <label htmlFor="issuingAuthority">Issuing Authority</label>
                <input
                  id="issuingAuthority"
                  {...register('passenger.passport.issuingAuthority')}
                />
              </div>
            </div>
          </fieldset>

          <label className={styles.conditions}>
            <input type="checkbox" {...register('conditionsAccepted')} />
            <span>I accept the general conditions of carriage</span>
          </label>

          <div className="btn-row">
            <button className="btn-primary">Check-in</button>
            <button type="button" onClick={() => navigate('/next-flights')}>
              Next Flights
            </button>
          </div>
        </form>

        <DocumentScan status={status} onSelect={analyze} />
      </div>

      {isCheckedIn && (
        <Modal onClose={() => setIsCheckedIn(false)}>
          <h2>Check-in Confirmation</h2>
          <p>You are checked in now</p>
          <button type="button" onClick={() => setIsCheckedIn(false)}>
            OK
          </button>
        </Modal>
      )}
    </>
  );
}
