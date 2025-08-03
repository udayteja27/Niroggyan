import { Link } from "react-router-dom";

function DoctorCard({ doctor }) {
  return (
    <Link
      to={`/doctor/${doctor.id}`}
      className="border p-4 rounded shadow hover:bg-gray-100 dark:hover:bg-gray-800 flex items-center gap-4"
    >
      <img
        src={doctor.image}
        alt={doctor.name}
        className="w-20 h-20 rounded-full object-cover"
      />
      <div>
        <h2 className="text-xl font-semibold">{doctor.name}</h2>
        <p>{doctor.specialization}</p>
        <p className={doctor.available ? "text-green-500" : "text-red-500"}>
          {doctor.available ? "Available" : "Not Available"}
        </p>
      </div>
    </Link>
  );
}

export default DoctorCard;
