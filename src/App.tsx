import { Routes, Route } from "react-router-dom";

function Placeholder({ title }: { title: string }) {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <h1 className="font-serif text-4xl text-navy">{title}</h1>
    </div>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Placeholder title="KWVRS Home" />} />
    </Routes>
  );
}
