export default function Header({ generalData }) {
  return (
    <div className="cv-section header">
      <h1>{generalData.fullName}</h1>
      <div className="under">
        {generalData.email && <h2>{generalData.email}</h2>}
        {generalData.phoneNumber && <h2>{generalData.phoneNumber}</h2>}
        {generalData.address && <h2>{generalData.address}</h2>}
        <h2>
          <a href={generalData.linkedin || '#'} target="_blank">
            Linkedin
          </a>{' '}
          /{' '}
          <a href={generalData.github || '#'} target="_blank">
            GitHub
          </a>
        </h2>
      </div>
    </div>
  );
}
