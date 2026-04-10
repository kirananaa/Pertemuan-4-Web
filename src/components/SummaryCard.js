import { useContext } from "react";
import { ServiceContext } from "../context/ServiceContext";

const SummaryCard = () => {
  const { services, totalIncome } = useContext(ServiceContext);

  return (
    <div style={styles.card}>
      <h3>📊 Ringkasan</h3>
      <p>Total Servis: {services.length}</p>
      <p>Total Pendapatan: Rp {totalIncome}</p>
    </div>
  );
};

const styles = {
  card: {
    backgroundColor: "#e3f2fd",
    padding: "15px",
    borderRadius: "10px",
    marginBottom: "20px",
  },
};

export default SummaryCard;