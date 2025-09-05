import { useState } from 'react';
import './App.css';

const doctors = ["Doctor A", "Doctor B", "Doctor C"];

function App() {
    const [appointments, setAppointments] = useState([]);
    const [showForm, setShowForm] = useState(false);
    const [formData, setFormData] = useState({
        date: "",
        time: "",
        duration: 30,
        doctor: doctors[0],
    });

    const handleAdd = () => {
        const start = new Date(`${formData.date}T${formData.time}`);
        const end = new Date(start.getTime() + formData.duration * 60000);

        const conflict = appointments.some(
            (appt) =>
                appt.doctor === formData.doctor &&
                ((start >= appt.start && start < appt.end) ||
                    (end > appt.start && end <= appt.end) ||
                    (start <= appt.start && end >= appt.end))
        );

        if (conflict) {
            alert("This doctor is already booked at this time.");
            return;
        }

        const newAppt={
            id: Date.now(),
            doctor: formData.doctor,
            start,
            end,
        };

        setAppointments([...appointments, newAppt]);
        setShowForm(false);
    };

    const handleDelete = (id) => {
        if (window.confirm("Delete this appointment?")) {
            setAppointments(appointments.filter((appt) => appt.id !== id));
        }
    };

    const renderCalendar = () => {
        const hours = Array.from({ length: 10 }, (_, i) => i + 9); // 9 AM - 6 PM
        const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

        return (
            <div className="calendar-container">
                <table className="calendar">
                    <thead>
                    <tr>

                        <th className="time-col">Time</th>
                        {days.map((d) => (
                            <th key={d}>{d}</th>
                        ))}

                    </tr>
                    </thead>
                    <tbody>

                    {hours.map((h) => (
                        <tr key={h}>
                            <td className="time-col">{h}:00</td>
                            {days.map((d, idx) => (
                                <td key={d + h} className="cell">
                                    {appointments
                                        .filter(
                                            (appt) =>
                                                appt.start.getDay() === idx &&
                                                appt.start.getHours() === h
                                        )
                                        .map((appt) => (
                                            <div
                                                key={appt.id}
                                                className="event-card"
                                                onClick={() => handleDelete(appt.id)}
                                            >
                                                <div className="event-header">
                                                    <span className="event-doctor">{appt.doctor}</span>
                                                    <span className="event-time">
                              {appt.start.getHours()}:
                                                        {String(appt.start.getMinutes()).padStart(2, "0")} -{" "}
                                                        {appt.end.getHours()}:
                                                        {String(appt.end.getMinutes()).padStart(2, "0")}
                            </span>

                                                </div>

                                                <div className="bin-icon">
                                                    <div className="event-body">Appointment</div>
                                                <svg width="20px" height="20px" viewBox="0 0 1024 1024"
                                                     className="icon" version="1.1" xmlns="http://www.w3.org/2000/svg"
                                                     fill="#000000">

                                                    <g id="SVGRepo_bgCarrier" stroke-width="0"/>

                                                    <g id="SVGRepo_tracerCarrier" stroke-linecap="round"
                                                       stroke-linejoin="round"/>

                                                    <g id="SVGRepo_iconCarrier">

                                                        <path
                                                            d="M891.985346 118.062169H132.453901c-21.242549 0 7.385285 95.748636 7.385285 95.748636l81.566801 673.649991c1.372006 11.37127 9.543635 22.025821 20.586238 24.967444 4.380181 1.174396 537.768122 0.324572 542.279361-0.849825 11.176732-2.941623 19.411842-12.746348 20.783848-24.184171l79.60606-673.583439c0.002048 0.001024 28.629881-95.748636 7.323852-95.748636z"
                                                            fill="#27323A"/>

                                                        <path
                                                            d="M484.995025 613.806966v150.780424h-96.729519l-10.129297-150.780424zM332.384917 764.58739h-67.254932l-18.625498-150.780424h75.751132zM318.527653 558.053338h-78.886269l-19.345289-157.25138h87.64356zM484.995025 400.801958v157.25138H374.412338l-10.524517-157.25138zM659.701601 400.801958L649.177084 558.053338H540.748652V400.801958zM645.453213 613.806966l-10.133393 150.780424h-94.571168V613.806966zM691.204505 764.58739l10.129298-150.780424h79.476026L762.705489 764.58739zM705.057674 558.053338l10.587998-157.25138h90.783816l-18.887613 157.25138z"
                                                            fill="#719df4"/>

                                                        <path
                                                            d="M882.18062 244.530437H142.355896c-36.960212 0-66.927288-29.967076-66.927288-66.927289s29.966052-66.927288 66.927288-66.927288h739.824724c36.960212 0 66.927288 29.966052 66.927288 66.927288-0.001024 36.961236-29.967076 66.927288-66.927288 66.927289z"
                                                            fill="#27323A"/>

                                                        <path
                                                            d="M142.355896 194.335482c-9.215992 0-16.73131-7.516342-16.73131-16.73131s7.516342-16.73131 16.73131-16.73131h739.824724c9.215992 0 16.73131 7.516342 16.73131 16.73131s-7.516342 16.73131-16.73131 16.73131H142.355896z"
                                                            fill="#ff0000"/>

                                                        <path
                                                            d="M484.995025 227.799126v117.252276H360.096373l-7.873678-117.252276zM663.489977 345.051402H540.748652V227.799126h131.565169zM296.341082 227.799126l7.874702 117.252276H213.431968l-14.475691-117.252276zM813.161534 345.051402h-93.787896l7.873678-117.252276h100.032573z"
                                                            fill="#FFFFFF"/>

                                                    </g>

                                                </svg>


                                                </div>
                                            </div>
                                        ))}
                                </td>

                            ))}
                        </tr>
                    ))}
                    </tbody>
                </table>
            </div>

        );
    };



    return (
        <div className="App">
            <div className="header">
                <h2>Clinic Calendar</h2>
                <button className="add-btn" onClick={() => setShowForm(true)}>
                    + Add Appointment
                </button>
            </div>

            {showForm && (
                <div className="modal">
                    <div className="modal-content">
                        <h3>Add Appointment</h3>
                        <input
                            type="date"
                            value={formData.date}
                            onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                        />
                        <input
                            type="time"
                            value={formData.time}
                            onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                        />
                        <input
                            type="number"
                            placeholder="Duration (minutes)"
                            value={formData.duration}
                            onChange={(e) =>
                                setFormData({ ...formData, duration: Number(e.target.value) })

                            }/>
                        <select  style={{width:340}}
                            value={formData.doctor}
                            onChange={(e) => setFormData({ ...formData, doctor: e.target.value })}>
                            {doctors.map((doc) => (
                                <option key={doc}>{doc}</option>
                            ))}
                        </select>
                        <div className="popup-btn">
                            <button onClick={handleAdd}>Save</button>
                            <button className="cancel" onClick={() => setShowForm(false)}>
                                Cancel
                            </button>
                        </div>
                    </div>
                </div>
            )}


            {renderCalendar()}
        </div>

    );

}

export default App;


