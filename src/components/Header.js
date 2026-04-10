const Header = () => (
  <header style={styles.header}>
    <h1>📱 Aplikasi Service HP</h1>
    <p>Manajemen data perbaikan smartphone</p>
  </header>
);

const styles = {
  header: {
    textAlign: "center",
    backgroundColor: "#1976d2",
    color: "white",
    padding: "20px",
    borderRadius: "10px",
    marginBottom: "20px",
  },
};

export default Header;