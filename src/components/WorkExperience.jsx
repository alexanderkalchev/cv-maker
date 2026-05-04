function WorkExperienceItem({ data }) {
  return (
    <div className="work-item list-section-item">
      <div>
        <h4>{data.companyName}</h4>
        <h4>
          {data.startDate} - {data.endDate}
        </h4>
      </div>
      <div>
        <h4>{data.jobTitle}</h4>
        <h4>{data.location}</h4>
      </div>
      <ul>
        {data.responsibilities.split(';').map((responsibility) => (
          <li>{responsibility}</li>
        ))}
      </ul>
    </div>
  );
}

export default function WorkExperienceList({ occupationalData }) {
  const workExperienceList = occupationalData.map((data) => (
    <WorkExperienceItem data={data} />
  ));

  return (
    <div className="cv-sesction work list-section">
      <h3>Work</h3>
      {workExperienceList.length !== 0 ? (
        <div>{workExperienceList}</div>
      ) : (
        'None'
      )}
    </div>
  );
}
