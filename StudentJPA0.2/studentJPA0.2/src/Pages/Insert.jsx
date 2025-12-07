import { useState } from "react";
import axios from "axios";

const Insert = () => {

  const [data, setData] = useState({
    name: "",
    city: "",
    age: "",
    clss: "",
    fees: ""
  });

  const handleChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post("http://localhost:8080/student/save", data);
      alert("Saved Successfully!");
    } catch (err) {
      alert("Error saving data");
      console.error(err);
    }
  };

  return (
    <>
      <h2>Insert Student</h2>

      <form onSubmit={handleSubmit}>

        <input type="text" name="name" placeholder="Name"
          onChange={handleChange} value={data.name} />

        <input type="text" name="city" placeholder="City"
          onChange={handleChange} value={data.city} />

        <input type="number" name="age" placeholder="Age"
          onChange={handleChange} value={data.age} />

        <input type="text" name="clss" placeholder="Class"
          onChange={handleChange} value={data.clss} />

        <input type="number" name="fees" placeholder="Fees"
          onChange={handleChange} value={data.fees} />

        <button type="submit">Save</button>
      </form>
    </>
  );
};

export default Insert;
