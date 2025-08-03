import { useState } from "react";
import { useAppointments } from "../context/AppointmentContext";
import { Link } from "react-router-dom";

function Header() {
  const { appointments } = useAppointments();
  const [showList, setShowList] = useState(false);

  return (
    <div className="flex justify-between items-center px-6 py-4 bg-blue-600 text-white">
      <Link to="/" className="text-xl font-bold">
        🩺 Healthcare App
      </Link>
      <div>
        <button
          onClick={() => setShowList(!showList)}
          className="bg-white text-blue-600 px-4 py-2 rounded hover:bg-gray-200"
        >
          My Appointments ({appointments.length})
        </button>
        {showList && (
          <div className="absolute right-6 mt-2 bg-white text-black p-4 shadow rounded w-80 z-10">
            <h3 className="font-bold mb-2">Appointments</h3>
            {appointments.length === 0 ? (
              <p className="text-sm text-gray-600">No appointments yet.</p>
            ) : (
              <ul className="text-sm space-y-2 max-h-64 overflow-y-auto">
                {appointments.map((a, i) => (
                  <li key={i} className="border-b pb-1">
                    <p><strong>Dr:</strong> {a.doctorName}</p>
                    <p><strong>Name:</strong> {a.name}</p>
                    <p><strong>Date:</strong> {new Date(a.datetime).toLocaleString()}</p>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default Header;
