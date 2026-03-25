import { useEffect, useState } from "react";
import axios from "axios";

const EditPage = ({ page }) => {
  const [data, setData] = useState({
    heroTitle: "",
    heroSubtitle: "",
    welcomeTitle: "",
    welcomeText: "",
    maldivesTitle: "",
    maldivesText: "",
    therapyTitle: "",
    therapyText: "",
    director1Quote: "",
    director2Quote: "",
  });

  /* 🔹 GET content */
  useEffect(() => {
    axios
      .get(`http://localhost:5000/api/admin/content/${page}`)
      .then((res) => {
        if (res.data) {
          setData({
            heroTitle: res.data.heroTitle || "",
            heroSubtitle: res.data.heroSubtitle || "",
            welcomeTitle: res.data.welcomeTitle || "",
            welcomeText: res.data.welcomeText || "",
            maldivesTitle: res.data.maldivesTitle || "",
            maldivesText: res.data.maldivesText || "",
            therapyTitle: res.data.therapyTitle || "",
            therapyText: res.data.therapyText || "",
            director1Quote: res.data.director1Quote || "",
            director2Quote: res.data.director2Quote || "",
          });
        }
      })
      .catch((err) => console.log(err));
  }, [page]);

  /* 🔹 HANDLE CHANGE */
  const handleChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  /* 🔹 SAVE content */
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post("http://localhost:5000/api/admin/content", {
        page,
        ...data,
      });

      alert("Page content updated ✅");
    } catch (err) {
      alert("Update failed ❌");
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ maxWidth: "800px" }}>
      <h2>Edit {page.toUpperCase()} Page</h2>

      {/* HERO SECTION */}
      <h3>Hero Section</h3>

      <input
        name="heroTitle"
        placeholder="Hero Title"
        value={data.heroTitle}
        onChange={handleChange}
      />

      <input
        name="heroSubtitle"
        placeholder="Hero Subtitle"
        value={data.heroSubtitle}
        onChange={handleChange}
      />

      {/* WELCOME SECTION */}
      <h3>Welcome Section</h3>

      <input
        name="welcomeTitle"
        placeholder="Welcome Title"
        value={data.welcomeTitle}
        onChange={handleChange}
      />

      <textarea
        name="welcomeText"
        placeholder="Welcome Text"
        value={data.welcomeText}
        onChange={handleChange}
      />

      {/* MALDIVES SECTION */}
      <h3>Maldives Section</h3>

      <input
        name="maldivesTitle"
        placeholder="Maldives Title"
        value={data.maldivesTitle}
        onChange={handleChange}
      />

      <textarea
        name="maldivesText"
        placeholder="Maldives Text"
        value={data.maldivesText}
        onChange={handleChange}
      />

      {/* THERAPY SECTION */}
      <h3>Therapy Section</h3>

      <input
        name="therapyTitle"
        placeholder="Therapy Title"
        value={data.therapyTitle}
        onChange={handleChange}
      />

      <textarea
        name="therapyText"
        placeholder="Therapy Text"
        value={data.therapyText}
        onChange={handleChange}
      />

      {/* DIRECTORS SECTION */}
      <h3>Directors Quotes</h3>

      <textarea
        name="director1Quote"
        placeholder="Director 1 Quote"
        value={data.director1Quote}
        onChange={handleChange}
      />

      <textarea
        name="director2Quote"
        placeholder="Director 2 Quote"
        value={data.director2Quote}
        onChange={handleChange}
      />

      <br /><br />

      <button type="submit">Save All Changes</button>
    </form>
  );
};

export default EditPage;