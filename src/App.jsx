import { useState } from 'react';
import Header from './components/Header.jsx';
import DataEntry from './components/DataEntry.jsx';
import ExampleView from './components/ExampleView.jsx';
import './styles/style.css';

export default function App() {
  const [generalData, setGeneralData] = useState({
    fullName: '',
    email: '',
    phoneNumber: '',
    address: '',
    linkedin: '',
    github: '',
  });
  const [educationData, setEducationData] = useState([]);
  const [occupationalData, setOccupationalData] = useState([]);

  return (
    <main>
      <DataEntry
        generalData={generalData}
        setGeneralData={setGeneralData}
        educationData={educationData}
        setEducationData={setEducationData}
        occupationalData={occupationalData}
        setOccupationalData={setOccupationalData}
      />
      <ExampleView
        generalData={generalData}
        educationData={educationData}
        occupationalData={occupationalData}
      />
    </main>
  );
}
