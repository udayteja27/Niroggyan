import { useForm } from "react-hook-form";
import { useState } from "react";
import { useAppointments } from "../context/AppointmentContext";

function AppointmentForm({ doctorName }) {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const [submitted, setSubmitted] = useState(false);
  const { addAppointment } = useAppointments();

  const onSubmit = (data) => {
    const fullAppointment = { ...data, doctorName };
    addAppointment(fullAppointment);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="mt-4 p-4 bg-green-100 border border-green-400 rounded">
        Appointment booked with <strong>{doctorName}</strong>!
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="mt-4 grid gap-4 max-w-md">
      <input
        {...register("name", { required: true })}
        placeholder="Patient Name"
        className="border p-2"
      />
      {errors.name && <p className="text-red-500 text-sm">Name is required.</p>}

      <input
        {...register("email", {
          required: true,
          pattern: /^\S+@\S+$/i,
        })}
        placeholder="Email"
        className="border p-2"
      />
      {errors.email && <p className="text-red-500 text-sm">Valid email is required.</p>}

      <input
        type="datetime-local"
        {...register("datetime", { required: true })}
        className="border p-2"
      />
      {errors.datetime && <p className="text-red-500 text-sm">Please select a date and time.</p>}

      <button
        type="submit"
        className="bg-blue-500 text-white p-2 rounded hover:bg-blue-600"
      >
        Book Appointment
      </button>
    </form>
  );
}

export default AppointmentForm;
