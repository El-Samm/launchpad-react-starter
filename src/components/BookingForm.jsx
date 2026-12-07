// TODO (task 3): a booking form as a "controlled form".
//
// Fields: name, phone, service (a <select> built from the services prop), date.
// Each input gets its value from state and updates state in onChange.
//
// When the form is submitted:
//   - call event.preventDefault() so the page does not reload;
//   - check the fields. Show a message next to the form if:
//       * name is empty,
//       * phone is not like 07XXXXXXXX or 2547XXXXXXXX,
//       * no service is chosen, or no date is chosen;
//   - if everything is fine, call the onAdd prop with the new booking
//     ({ name, phone, service, date }) and clear the form.
//
// Props to add: ({ services, onAdd })
// Every <input> needs a <label> (use htmlFor + id) so screen readers can read it.

export default function BookingForm() {
  return <p className="todo">TODO (task 3): booking form.</p>
}
