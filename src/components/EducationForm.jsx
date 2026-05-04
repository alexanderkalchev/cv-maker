import { useState } from 'react';
import '../styles/form.css';

export default function EducationForm({ educationData, setEducationData }) {
  const [currData, setCurrData] = useState({
    institutionName: '',
    graduationDate: '',
    degree: '',
    city: '',
    accolades: '',
  });

  const [count, setCount] = useState(0);

  function handleAddClick(e) {
    e.preventDefault();
    if (!e.target.parentNode.checkValidity()) {
      e.target.parentNode.reportValidity();
      return;
    }
    setEducationData([
      ...educationData,
      { id: crypto.randomUUID(), ...currData },
    ]);
    setCurrData({
      institutionName: '',
      graduationDate: '',
      degree: '',
      city: '',
      accolades: '',
    });
    setCount(0 + 1);
  }

  function handleDeletClick(e, id) {
    e.preventDefault();
    setEducationData(educationData.filter((data) => data.id !== id));
  }

  return (
    <div className="form">
      {educationData
        .sort((one, two) => (one.id < two.id ? -1 : one.id > two.id ? 1 : 0))
        .map((data) => {
          return (
            <form key={data.id}>
              <div>
                <label htmlFor="institutionName">Insitution name</label>
                <input
                  type="text"
                  name="institutionName"
                  value={data.institutionName}
                  onChange={(e) => {
                    data.institutionName = e.target.value;
                    setEducationData([
                      ...educationData.filter((item) => item.id !== data.id),
                      data,
                    ]);
                  }}
                />
              </div>
              <div>
                <label htmlFor="graduationDate">Graduation date</label>
                <input
                  type="text"
                  name="graduationDate"
                  value={data.graduationDate}
                  onChange={(e) => {
                    data.graduationDate = e.target.value;
                    setEducationData([
                      ...educationData.filter((item) => item.id !== data.id),
                      data,
                    ]);
                  }}
                />
              </div>
              <div>
                <label htmlFor="degree">Degree</label>
                <input
                  type="text"
                  name="degree"
                  value={data.degree}
                  onChange={(e) => {
                    data.degree = e.target.value;
                    setEducationData([
                      ...educationData.filter((item) => item.id !== data.id),
                      data,
                    ]);
                  }}
                />
              </div>
              <div>
                <label htmlFor="city">City</label>
                <input
                  type="text"
                  name="city"
                  value={data.city}
                  onChange={(e) => {
                    data.city = e.target.value;
                    setEducationData([
                      ...educationData.filter((item) => item.id !== data.id),
                      data,
                    ]);
                  }}
                />
              </div>
              <div>
                <label htmlFor="accolades">
                  Accolades (enter accolades separated by a semicolon)
                </label>
                <input
                  type="text"
                  name="accolades"
                  value={data.accolades}
                  onChange={(e) => {
                    data.accolades = e.target.value;
                    setEducationData([
                      ...educationData.filter((item) => item.id !== data.id),
                      data,
                    ]);
                  }}
                />
              </div>
              <button onClick={(e) => handleDeletClick(e, data.id)}>
                Delete
              </button>
            </form>
          );
        })}
      <form noValidate>
        <div>
          <label htmlFor="institutionName">Insitution name</label>
          <input
            type="text"
            name="institutionName"
            value={currData.institutionName}
            onChange={(e) =>
              setCurrData({ ...currData, institutionName: e.target.value })
            }
            required
          />
        </div>
        <div>
          <label htmlFor="graduationDate">Graduation date</label>
          <input
            type="text"
            name="graduationDate"
            value={currData.graduationDate}
            onChange={(e) =>
              setCurrData({ ...currData, graduationDate: e.target.value })
            }
            required
          />
        </div>
        <div>
          <label htmlFor="degree">Degree</label>
          <input
            type="text"
            name="degree"
            value={currData.degree}
            onChange={(e) =>
              setCurrData({ ...currData, degree: e.target.value })
            }
            required
          />
        </div>
        <div>
          <label htmlFor="city">City</label>
          <input
            type="text"
            name="city"
            value={currData.city}
            onChange={(e) => setCurrData({ ...currData, city: e.target.value })}
            required
          />
        </div>
        <div>
          <label htmlFor="accolades">
            Accolades (enter accolades separated by a semicolon)
          </label>
          <input
            type="text"
            name="accolades"
            value={currData.accolades}
            onChange={(e) =>
              setCurrData({ ...currData, accolades: e.target.value })
            }
            required
          />
        </div>
        <button onClick={handleAddClick}>Add</button>
      </form>
    </div>
  );
}
