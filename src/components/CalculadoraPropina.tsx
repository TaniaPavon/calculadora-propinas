import { useState } from "react";

export default function CalculadoraPropina() {
  const [cuenta, setCuenta] = useState<string>("");
  const [porcentaje, setPorcentaje] = useState<number>(15);
  const [propina, setPropina] = useState<string | null>(null);
  const [total, setTotal] = useState<string | null>(null);
  const [descuentoAplicado, setDescuentoAplicado] = useState<string | null>(null);
  const [alerta, setAlerta] = useState<string>("");

  const calcularPropina = () => {
    let monto = parseFloat(cuenta);

    if (isNaN(monto) || monto <= 0) {
      setAlerta("❌ Por favor ingresa un número válido mayor que 0.");
      setPropina(null);
      setTotal(null);
      setDescuentoAplicado(null);
      return;
    }

    setAlerta("");

    // Aplicar descuento automático si la cuenta está entre 1000 y 3000
    let descuento = 0;
    if (monto > 1000 && monto <= 3000) {
      descuento = (monto * porcentaje) / 100; // porcentaje seleccionado
    }

    const montoConDescuento = monto - descuento;
    const cantidadPropina = (montoConDescuento * porcentaje) / 100;
    const totalCuenta = montoConDescuento + cantidadPropina;

    setDescuentoAplicado(descuento > 0 ? descuento.toFixed(2) : "0.00");
    setPropina(cantidadPropina.toFixed(2));
    setTotal(totalCuenta.toFixed(2));
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-white shadow-lg rounded-lg">
      <h1 className="text-2xl font-bold text-center mb-6">Calculadora de Propinas</h1>

      {alerta && (
        <div className="bg-red-100 text-red-700 p-2 rounded mb-4 text-center">
          {alerta}
        </div>
      )}

      <div className="mb-4">
        <label className="block mb-1 font-semibold">Monto de la cuenta</label>
        <input
          type="text"
          value={cuenta}
          onChange={(e) => setCuenta(e.target.value)}
          placeholder="Ej. 100.50"
          className="w-full p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <div className="mb-4">
        <label className="block mb-1 font-semibold">Selecciona el porcentaje de propina / descuento</label>
        <div className="flex gap-3">
          {[10, 15, 20].map((p) => (
            <button
              key={p}
              onClick={() => setPorcentaje(p)}
              className={`px-4 py-2 rounded ${
                porcentaje === p ? "bg-blue-500 text-white" : "bg-gray-200"
              }`}
            >
              {p}%
            </button>
          ))}
        </div>
      </div>

      <button
        onClick={calcularPropina}
        className="w-full bg-green-500 text-white py-2 rounded hover:bg-green-600 transition"
      >
        Calcular
      </button>

      {propina && total && (
        <div className="mt-6 bg-gray-100 p-4 rounded text-center">
          <p className="mb-2 font-semibold">
            Descuento aplicado: ${descuentoAplicado}
          </p>
          <p className="mb-2 font-semibold">Propina: ${propina}</p>
          <p className="font-semibold">Total a pagar: ${total}</p>
        </div>
      )}
    </div>
  );
}

