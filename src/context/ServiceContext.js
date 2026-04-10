import React, { createContext, useState } from "react";

export const ServiceContext = createContext();

export const ServiceProvider = ({ children }) => {
  const [services, setServices] = useState([]);
  const [filterStatus, setFilterStatus] = useState("Semua");
  const [searchTerm, setSearchTerm] = useState("");

  const addService = (service) => {
    setServices([
      ...services,
      { id: Date.now(), status: "Menunggu", ...service },
    ]);
  };

  const updateStatus = (id, status) => {
    setServices(
      services.map((s) =>
        s.id === id ? { ...s, status } : s
      )
    );
  };

  const deleteService = (id) => {
    setServices(services.filter((s) => s.id !== id));
  };

  const filteredServices = services.filter((s) => {
    const matchStatus =
      filterStatus === "Semua" || s.status === filterStatus;
    const matchSearch = s.customer
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    return matchStatus && matchSearch;
  });

  const totalIncome = services.reduce(
    (sum, s) => sum + Number(s.cost || 0),
    0
  );

  return (
    <ServiceContext.Provider
      value={{
        services,
        addService,
        updateStatus,
        deleteService,
        filterStatus,
        setFilterStatus,
        searchTerm,
        setSearchTerm,
        filteredServices,
        totalIncome,
      }}
    >
      {children}
    </ServiceContext.Provider>
  );
};