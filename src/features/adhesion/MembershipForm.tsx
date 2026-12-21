import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation } from '@tanstack/react-query';
import { useSyncExternalStore } from 'react';
import { useForm } from 'react-hook-form';
import { Link } from 'react-router';
import { submitMembership } from '../../services/membership';
import { membershipSchema, type Membership, type MembershipInput } from '../../types/schemas';
import ui from '../../components/ui.module.css';
import s from './Form.module.css';

const subscribe = () => () => {};

export function MembershipForm() {
  // Désactivé tant que le JS n'est pas chargé : évite un envoi natif en GET.
  const ready = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<MembershipInput, unknown, Membership>({
    resolver: zodResolver(membershipSchema),
    defaultValues: { nom: '', email: '', message: '', consent: false, website: '' },
  });
  const mutation = useMutation({ mutationFn: submitMembership });

  const a11y = (name: keyof MembershipInput) => ({
    'aria-invalid': errors[name] ? true : undefined,
    'aria-describedby': errors[name] ? `${name}-error` : undefined,
  });
  const error = (name: keyof MembershipInput) =>
    errors[name] && (
      <p id={`${name}-error`} className={s.error}>
        {errors[name].message}
      </p>
    );

  return (
    <form
      method="post"
      noValidate
      className={s.form}
      onSubmit={(e) => void handleSubmit((data) => mutation.mutate(data))(e)}
    >
      <p>Tous les champs sont obligatoires.</p>
      <div className={s.field}>
        <label htmlFor="nom">Nom</label>
        <input id="nom" autoComplete="name" required {...a11y('nom')} {...register('nom')} />
        {error('nom')}
      </div>
      <div className={s.field}>
        <label htmlFor="email">Adresse e-mail</label>
        <input
          id="email"
          type="email"
          autoComplete="email"
          required
          {...a11y('email')}
          {...register('email')}
        />
        {error('email')}
      </div>
      <div className={s.field}>
        <label htmlFor="message">Message</label>
        <textarea id="message" rows={5} required {...a11y('message')} {...register('message')} />
        {error('message')}
      </div>
      <div className={s.trap} aria-hidden="true">
        <label htmlFor="website">Ne pas remplir</label>
        <input id="website" tabIndex={-1} autoComplete="off" {...register('website')} />
      </div>
      <div className={s.consent}>
        <input
          id="consent"
          type="checkbox"
          required
          {...a11y('consent')}
          {...register('consent')}
        />
        <label htmlFor="consent">
          J’accepte que ces données soient utilisées pour répondre à ma demande, selon la{' '}
          <Link to="/confidentialite/">politique de confidentialité</Link>.
        </label>
      </div>
      {error('consent')}
      <div>
        <button
          type="submit"
          className={`${ui.btn} ${ui.dark}`}
          disabled={!ready || mutation.isPending}
        >
          Envoyer
        </button>
      </div>
      <div role="status" aria-live="polite" className={s.status}>
        {Object.keys(errors).length > 0 && <p>Le formulaire contient des erreurs.</p>}
        {mutation.data === 'sent' && <p>Merci, votre demande a été envoyée.</p>}
        {mutation.data === 'unavailable' && (
          <p>L’envoi en ligne n’est pas encore disponible : votre message n’a pas été transmis.</p>
        )}
        {mutation.isError && <p>L’envoi a échoué. Veuillez réessayer plus tard.</p>}
      </div>
    </form>
  );
}
