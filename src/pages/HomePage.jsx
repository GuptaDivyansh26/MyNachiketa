import {useState} from 'react';

const BASE_URL = 'https://testaug.onrender.com';

export default function HomePage() {
    const [data, setData] = useState([]);
    const [error, setError] = useState(null);

    async function loadData() {
        try {
            const response = await fetch(BASE_URL + '/api/staff');
            const result = await response.json();
            setData(result.data);
        } catch (err) {
            setError(err);
        }
    }

    return (
        <>
            <div>Staff Members</div>

            <div>

                {loadData()};
                {
                    data.forEach(e => {
                        console.log(e);
                        <div className="staff-name">{e.id}</div>
                        <div className="staff-position">{e.employeeCode}</div>
                        <div className="staff-position">{e.fullName}</div>
                        <div className="staff-position">{e.email}</div>
                        <div className="staff-position">{e.phone}</div>
                        <div className="staff-position">{e.role}</div>
                        <div className="staff-position">{e.department}</div>
                        <div className="staff-position">{e.shift}</div>
                        <div className="staff-position">{e.status}</div>
                        <div className="staff-position">{e.joiningDate}</div>
                    });
                }

                {/* data.map((e, i) => {
                    <ul className="staff-list" key={i}>
                        <li className="staff-item">
                            <div className="staff-name">{e.id}</div>
                            <div className="staff-position">{e.employeeCode}</div>
                            <div className="staff-position">{e.fullName}</div>
                            <div className="staff-position">{e.email}</div>
                            <div className="staff-position">{e.phone}</div>
                            <div className="staff-position">{e.role}</div>
                            <div className="staff-position">{e.department}</div>
                            <div className="staff-position">{e.shift}</div>
                            <div className="staff-position">{e.status}</div>
                            <div className="staff-position">{e.joiningDate}</div>
                        </li>
                    </ul> */}
                {/* }); */}
            </div>
        </>
    );
}