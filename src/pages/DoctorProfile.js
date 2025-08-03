import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import AppointmentForm from "../components/AppointmentForm";

function DoctorProfile() {
  const { id } = useParams();
  const [doctor, setDoctor] = useState(null);

  useEffect(() => {
    fetch("/doctors.json")
      .then(res => res.json())
      .then(data => setDoctor(data.find(d => d.id === parseInt(id))));
  }, [id]);

  if (!doctor) return <p className="p-6">Loading...</p>;

  return (
    <div className="p-6">
      <img src={doctor.image} className="w-32 h-32 rounded-full mb-4" alt={doctor.name} />
      <h1 className="text-2xl font-bold">{doctor.name}</h1>
      <p className="text-gray-500">{doctor.specialization}</p>
      <p className="my-2">{doctor.bio}</p>
      <p className={doctor.available ? "text-green-500" : "text-red-500"}>
        {doctor.available ? "Available for appointments" : "Currently not available"}
      </p>
      {doctor.available && <AppointmentForm doctorName={doctor.name} />}
    </div>
  );
}

export default DoctorProfile;
