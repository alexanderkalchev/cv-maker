import { useState } from 'react';
import GeneralForm from './GeneralForm.jsx';
import WorkExperienceForm from './WorkExperienceForm.jsx';
import EducationForm from './EducationForm.jsx';
import '../styles/dataentry.css';

export default function DataEntry({
  generalData,
  setGeneralData,
  educationData,
  setEducationData,
  occupationalData,
  setOccupationalData,
}) {
  const [currSelection, setCurrSelection] = useState('general');

  return (
    <div className="data-entry">
      <div className="navigation">
        <button
          className={currSelection === 'general' ? 'selected' : null}
          onClick={() => setCurrSelection('general')}
        >
          General
        </button>
        <button
          className={currSelection === 'work' ? 'selected' : null}
          onClick={() => setCurrSelection('work')}
        >
          Work experience
        </button>
        <button
          className={currSelection === 'edu' ? 'selected' : null}
          onClick={() => setCurrSelection('edu')}
        >
          Education
        </button>
      </div>
      {currSelection === 'general' ? (
        <GeneralForm
          generalData={generalData}
          setGeneralData={setGeneralData}
        />
      ) : currSelection === 'work' ? (
        <WorkExperienceForm
          occupationalData={occupationalData}
          setOccupationalData={setOccupationalData}
        />
      ) : currSelection === 'edu' ? (
        <EducationForm
          educationData={educationData}
          setEducationData={setEducationData}
        />
      ) : (
        <GeneralForm />
      )}
    </div>
  );
}
