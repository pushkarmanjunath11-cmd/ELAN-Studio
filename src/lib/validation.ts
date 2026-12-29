// Lightweight, dependency-free validation for the appointment booking form.

export type BookingFormValues = {
  service: string;
  name: string;
  phone: string;
  date: string;
  time: string;
  notes: string;
};

export type BookingFormErrors = Partial<Record<keyof BookingFormValues, string>>;

export const emptyBookingForm: BookingFormValues = {
  service: "",
  name: "",
  phone: "",
  date: "",
  time: "",
  notes: "",
};

const PHONE_RE = /^[+().\-\s0-9]{7,20}$/;

export function validateBookingForm(values: BookingFormValues): BookingFormErrors {
  const errors: BookingFormErrors = {};

  if (!values.service.trim()) {
    errors.service = "Please choose the service you'd like.";
  }

  if (!values.name.trim()) {
    errors.name = "Please tell us your name.";
  } else if (values.name.trim().length < 2) {
    errors.name = "That name looks a little short.";
  }

  if (!values.phone.trim()) {
    errors.phone = "A phone number lets us reach you.";
  } else if (!PHONE_RE.test(values.phone.trim())) {
    errors.phone = "Please enter a valid phone number.";
  }

  if (!values.date.trim()) {
    errors.date = "Choose a preferred date.";
  }

  if (!values.time.trim()) {
    errors.time = "Choose a preferred time.";
  }

  return errors;
}

export function hasErrors(errors: BookingFormErrors): boolean {
  return Object.keys(errors).length > 0;
}
