import { redirect } from 'next/navigation';

export default function RegistrationRedirect() {
  redirect('/membership#registration-form');
}
