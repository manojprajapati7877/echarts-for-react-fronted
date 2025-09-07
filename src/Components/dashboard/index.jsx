import React, { useState } from 'react';
import RegistrationDropdown from '../registrationDropdown';
import Chart from '../chart';

const Dashboard = () => {
    const [selectedYear, setSelectedYear] = useState('');
    return (
        <div>
            <RegistrationDropdown selectedYear={selectedYear} setSelectedYear={setSelectedYear} />
            {selectedYear && <Chart selectedYear={selectedYear} />}
        </div>
    );
};

export default Dashboard;
