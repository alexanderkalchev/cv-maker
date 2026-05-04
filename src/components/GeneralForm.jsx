import '../styles/form.css';
import { useState } from 'react';

export default function GeneralForm({ generalData, setGeneralData }) {
  return (
    <form className="form">
      <div>
        <label htmlFor="full-name">Full name</label>
        <input
          type="text"
          name="full-name"
          value={generalData.fullName}
          onChange={(e) =>
            setGeneralData({ ...generalData, fullName: e.target.value })
          }
        />
      </div>
      <div>
        <label htmlFor="email">Email</label>
        <input
          type="text"
          name="email"
          value={generalData.email}
          onChange={(e) =>
            setGeneralData({ ...generalData, email: e.target.value })
          }
        />
      </div>
      <div>
        <label htmlFor="telephone">Telephone number</label>
        <input
          type="text"
          name="telephone"
          value={generalData.phoneNumber}
          onChange={(e) =>
            setGeneralData({ ...generalData, phoneNumber: e.target.value })
          }
        />
      </div>
      <div>
        <label htmlFor="address">Address</label>
        <input
          type="text"
          name="address"
          value={generalData.address}
          onChange={(e) =>
            setGeneralData({ ...generalData, address: e.target.value })
          }
        />
      </div>
      <div>
        <label htmlFor="linkedin">Linkedin profile link</label>
        <input
          type="text"
          name="linkedin"
          value={generalData.linkedin}
          onChange={(e) =>
            setGeneralData({ ...generalData, linkedin: e.target.value })
          }
        />
      </div>
      <div>
        <label htmlFor="github">Github profile link</label>
        <input
          type="text"
          name="github"
          value={generalData.github}
          onChange={(e) =>
            setGeneralData({ ...generalData, github: e.target.value })
          }
        />
      </div>
    </form>
  );
}
