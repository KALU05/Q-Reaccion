import "../../styles/atom.css";

export default function Atom({
  name,
  protons,
  electrons,
  neutrons,
  mass,
  type
}) {
  return (
    <div className="atom">
      <h2>{name}</h2>
      <p>Protones: {protons}</p>
      <p>Electrones: {electrons}</p>
      <p>Neutrones: {neutrons}</p>
      <p>Masa atómica: {mass}</p>
      <p>Es un: {type}</p>
    </div>
  );
}
