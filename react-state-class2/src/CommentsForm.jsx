import { useState } from "react";
import { useFormik } from "formik";

const validate = (values) => {
  const errors = {};
  if (!values.userName) {
    errors.userName = "Username cannot be empty";
  }

  return errors;
};

export default function CommentsForm({ addNewComment }) {
  // let [formData, setFormData] = useState({
  //   userName: "",
  //   remarks: "",
  //   rating: 5,
  // });

  let formik = useFormik({
    initialValues: {
      userName: "",
      remarks: "",
      rating: 5,
    },

    validate,
    onSubmit: (values) => {
      alert(JSON.stringify(values, null, 2));
    },
  });

  // let handleInputChange = (event) => {
  //   setFormData((currData) => {
  //     return { ...currData, [event.target.name]: event.target.value };
  //   });
  // };

  // let handleSubmit = (event) => {
  //   console.log(formData);
  //   addNewComment(formData);
  //   event.preventDefault();
  //   setFormData({ userName: "", remarks: "", rating: 5 });
  // };

  return (
    <div>
      <h3>Give a Comment!</h3>
      <form onSubmit={formik.handleSubmit}>
        <label htmlFor="username">Username</label>
        <input
          type="text"
          placeholder="username"
          value={formik.values.userName}
          onChange={formik.handleChange}
          id="username"
          name="userName"
        />
        {formik.errors.userName ? (
          <p style={{ color: "red" }}>{formik.errors.userName}</p>
        ) : null}
        <br />
        <br />
        <label htmlFor="remarks">Remarks</label>
        <textarea
          value={formik.values.remarks}
          placeholder=" Add few remarks"
          onChange={formik.handleChange}
          id="remarks"
          name="remarks"
        ></textarea>
        <br />
        <br />
        <label htmlFor="rating">Rating</label>
        <input
          type="number"
          placeholder="rating"
          min={1}
          max={5}
          value={formik.values.rating}
          onChange={formik.handleChange}
          id="rating"
          name="rating"
        />
        <br />
        <br />
        <button type="submit">Add Comment</button>
        <hr />
      </form>
    </div>
  );
}
