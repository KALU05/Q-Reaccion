import Atom from "./core/atoms/atom";

export default function App() {
  return (
    <div>
      <Atom
        name="Hidrógeno"
        protons={1}
        electrons={1}
        neutrons={0}
        mass={1.008}
        type="halogeno"
      />
    </div>
  );
}
