import { useState, useContext } from "react";
import { ServiceContext } from "../context/ServiceContext";

const ServiceForm = () => {
  const { addService } = useContext(ServiceContext);
  const [form, setForm] = useState({
    customer: "",
    phoneType: "",
    issue: "",
    cost: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.customer || !form.phoneType) return;
    addService(form);
    setForm({ customer: "", phoneType: "", issue: "", cost: "" });
  };

  return (
    <form onSubmit={handleSubmit} style={styles.form}>
      <input
        type="text"
        placeholder="Nama Pelanggan"
        value={form.customer}
        onChange={(e) =>
          setForm({ ...form, customer: e.target.value })
        }
        required
      />
      <input
        type="text"
        placeholder="Tipe HP"
        value={form.phoneType}
        onChange={(e) =>
          setForm({ ...form, phoneType: e.target.value })
        }
        required
      />
      <input
        type="text"
        placeholder="Kerusakan"
        value={form.issue}
        onChange={(e) =>
          setForm({ ...form, issue: e.target.value })
        }
      />
      <input
        type="number"
        placeholder="Biaya"
        value={form.cost}
        onChange={(e) =>
          setForm({ ...form, cost: e.target.value })
        }
      />
      <button type="submit">Tambah</button>
    </form>
  );
};

const styles = {
  form: {
    display: "grid",
    gap: "10px",
    marginBottom: "20px",
  },
};

export default ServiceForm;