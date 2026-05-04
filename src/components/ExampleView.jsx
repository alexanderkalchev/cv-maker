import Header from './Header.jsx';
import EducationList from './Education.jsx';
import WorkExperienceList from './WorkExperience.jsx';
import '../styles/exampleView.css';

export default function ExampleView({
  generalData,
  educationData,
  occupationalData,
}) {
  return (
    <div className="cv-example">
      <Header generalData={generalData} />
      <EducationList educationData={educationData} />
      <WorkExperienceList occupationalData={occupationalData} />
    </div>
  );
}
