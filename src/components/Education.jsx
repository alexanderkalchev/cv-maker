function EducationItem({ data }) {
  return (
    <div className="education-item list-section-item">
      <div>
        <h4>{data.institutionName}</h4>
        <h4>{data.graduationDate}</h4>
      </div>
      <div>
        <h4>{data.degree}</h4>
        <h4>{data.city}</h4>
      </div>
      <ul>
        {data.accolades.split(';').map((accolade) => (
          <li>{accolade}</li>
        ))}
      </ul>
    </div>
  );
}

export default function EducationList({ educationData }) {
  const educationList = educationData.map((data) => (
    <EducationItem data={data} />
  ));

  return (
    <div className="cv-sesction education list-section">
      <h3>Education</h3>
      {educationList.length !== 0 ? <div>{educationList}</div> : 'None'}
    </div>
  );
}
