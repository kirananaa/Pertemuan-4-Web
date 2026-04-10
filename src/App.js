import React from "react";
import { ServiceProvider } from "./context/ServiceContext";
import Header from "./components/Header";
import ServiceForm from "./components/ServiceForm";
import ServiceList from "./components/ServiceList";
import SummaryCard from "./components/SummaryCard";

function App() {
  return (
    <ServiceProvider>
      <div style={{ maxWidth: "800px", margin: "auto", padding: "20px" }}>
        <Header />
        <SummaryCard />
        <ServiceForm />
        <ServiceList />
      </div>
    </ServiceProvider>
  );
}

export default App;