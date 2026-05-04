import '../styles/form.css';
import { useState } from 'react';

export default function WorkExperienceForm({
  occupationalData,
  setOccupationalData,
}) {
  function handleAddClick(e) {
    e.preventDefault();
    if (!e.target.parentNode.checkValidity()) {
      e.target.parentNode.reportValidity();
      return;
    }
    setOccupationalData([...occupationalData, { id: count, ...currData }]);
    setCurrData({
      companyName: '',
      startDate: '',
      endDate: '',
      jobTitle: '',
      location: '',
      responsibilities: '',
    });
    setCount(count + 1);
  }

  function handleDeleteClick(e, id) {
    setOccupationalData(occupationalData.filter((data) => data.id !== id));
  }

  const [currData, setCurrData] = useState({
    companyName: '',
    startDate: '',
    endDate: '',
    jobTitle: '',
    location: '',
    responsibilities: '',
  });
  const [count, setCount] = useState(0);

  return (
    <div className="form">
      {occupationalData
        .sort((one, two) => (one.id < two.id ? -1 : one.id > two.id ? 1 : 0))
        .map((data) => {
          return (
            <form noValidate key={data.id}>
              <div>
                <label htmlFor="companyName">Company name</label>
                <input
                  type="text"
                  name="companyName"
                  value={data.companyName}
                  onChange={(e) => {
                    data.companyName = e.target.value;
                    setOccupationalData([
                      ...occupationalData.filter((item) => item.id !== data.id),
                      data,
                    ]);
                  }}
                />
              </div>
              <div>
                <label htmlFor="startDate">Start date</label>
                <input
                  type="text"
                  name="startDate"
                  value={data.startDate}
                  onChange={(e) => {
                    data.startDate = e.target.value;
                    setOccupationalData([
                      ...occupationalData.filter((item) => item.id !== data.id),
                      data,
                    ]);
                  }}
                />
              </div>
              <div>
                <label htmlFor="endDate">End date</label>
                <input
                  type="text"
                  name="endDate"
                  value={data.endDate}
                  onChange={(e) => {
                    data.endDate = e.target.value;
                    setOccupationalData([
                      ...occupationalData.filter((item) => item.id !== data.id),
                      data,
                    ]);
                  }}
                />
              </div>
              <div>
                <label htmlFor="jobTitle">Job title</label>
                <input
                  type="text"
                  name="jobTitle"
                  value={data.jobTitle}
                  onChange={(e) => {
                    data.jobTitle = e.target.value;
                    setOccupationalData([
                      ...occupationalData.filter((item) => item.id !== data.id),
                      data,
                    ]);
                  }}
                />
              </div>
              <div>
                <label htmlFor="location">Location</label>
                <input
                  type="text"
                  name="Location"
                  value={data.location}
                  onChange={(e) => {
                    data.location = e.target.value;
                    setOccupationalData([
                      ...occupationalData.filter((item) => item.id !== data.id),
                      data,
                    ]);
                  }}
                />
              </div>
              <div>
                <label htmlFor="responsibilities">Responsibilities</label>
                <input
                  type="text"
                  name="responsibilities"
                  value={data.responsibilities}
                  onChange={(e) => {
                    data.responsibilities = e.target.value;
                    setOccupationalData([
                      ...occupationalData.filter((item) => item.id !== data.id),
                      data,
                    ]);
                  }}
                />
              </div>
              <button onClick={(e) => handleDeleteClick(e, data.id)}>
                Delete
              </button>
            </form>
          );
        })}
      <form noValidate>
        <div>
          <label htmlFor="companyName">Company name</label>
          <input
            type="text"
            name="companyName"
            value={currData.companyName}
            onChange={(e) =>
              setCurrData({ ...currData, companyName: e.target.value })
            }
            required
          />
        </div>
        <div>
          <label htmlFor="startDate">Start date</label>
          <input
            type="text"
            name="startDate"
            value={currData.startDate}
            onChange={(e) =>
              setCurrData({ ...currData, startDate: e.target.value })
            }
            required
          />
        </div>
        <div>
          <label htmlFor="endDate">End date</label>
          <input
            type="text"
            name="endDate"
            value={currData.endDate}
            onChange={(e) =>
              setCurrData({ ...currData, endDate: e.target.value })
            }
            required
          />
        </div>
        <div>
          <label htmlFor="jobTitle">Job title</label>
          <input
            type="text"
            name="jobTitle"
            value={currData.jobTitle}
            onChange={(e) =>
              setCurrData({ ...currData, jobTitle: e.target.value })
            }
            required
          />
        </div>
        <div>
          <label htmlFor="location">Location</label>
          <input
            type="text"
            name="Location"
            value={currData.location}
            onChange={(e) =>
              setCurrData({ ...currData, location: e.target.value })
            }
            required
          />
        </div>
        <div>
          <label htmlFor="responsibilities">Responsibilities</label>
          <input
            type="text"
            name="responsibilities"
            value={currData.responsibilities}
            onChange={(e) =>
              setCurrData({ ...currData, responsibilities: e.target.value })
            }
            required
          />
        </div>
        <button onClick={handleAddClick}>Add</button>
      </form>
    </div>
  );
}
