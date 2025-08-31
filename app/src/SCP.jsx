function SCP({ selectedSCP }) {
  if (!selectedSCP) {
    return <p>No SCP selected.</p>;
  }

  return (
    <div className="scp-card">
      <h2 className="scp-item">{selectedSCP.item}</h2>
      <h3 className="scp-class">Class: {selectedSCP.class}</h3>
      <p><strong>Description:</strong> {selectedSCP.desc}</p>
      <p><strong>Containment:</strong> {selectedSCP.containment}</p>
    </div>
  );
}

export default SCP;
