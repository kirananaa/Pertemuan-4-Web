import { useContext } from "react";
import { ServiceContext } from "../context/ServiceContext";

const ServiceItem = ({ service }) => {
  const { updateStatus, deleteService } = useContext(ServiceContext);

  return (
    <div style={styles.card}>
      <h3>{service.customer}</h3>
      <p><strong>Tipe HP:</strong> {service.phoneType}</p>
      <p><strong>Kerusakan:</strong> {service.issue}</p>
      <p><strong>Biaya:</strong> Rp {service.cost}</p>

      <select
        value={service.status}
        onChange={(e) =>
          updateStatus(service.id, e.target.value)
        }
      >
        <option>Menunggu</option>
        <option>Proses</option>
        <option>Selesai</option>
        <option>Diambil</option>
      </select>

      <button onClick={() => deleteService(service.id)}>
        Hapus
      </button>
    </div>
  );
};

const styles = {
  card: {
    border: "1px solid #ccc",
    borderRadius: "10px",
    padding: "15px",
    marginBottom: "10px",
    backgroundColor: "#f9f9f9",
  },
};

export default ServiceItem;