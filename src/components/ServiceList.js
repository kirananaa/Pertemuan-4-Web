import { useContext } from "react";
import { ServiceContext } from "../context/ServiceContext";
import ServiceItem from "./ServiceItem";

const ServiceList = () => {
  const { filteredServices } = useContext(ServiceContext);

  if (filteredServices.length === 0) {
    return <p>Tidak ada data servis.</p>;
  }

  return (
    <div>
      {filteredServices.map((service) => (
        <ServiceItem key={service.id} service={service} />
      ))}
    </div>
  );
};

export default ServiceList;