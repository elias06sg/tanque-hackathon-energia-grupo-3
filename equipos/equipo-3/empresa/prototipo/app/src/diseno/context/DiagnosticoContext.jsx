'use client';
import { createContext, useContext, useState } from 'react';

// Guarda en memoria lo que el usuario llena en /diagnostico para mostrarlo en /resultado.
const DiagnosticoContext = createContext(null);

export function DiagnosticoProvider({ children }) {
  const [empresa, setEmpresa] = useState(null); // { razonSocial, ciudad, nivelTension, horasOperacion }
  const [facturas, setFacturas] = useState([]); // hasta 5 facturas
  const [resultado, setResultado] = useState(null); // salida del cálculo

  const reiniciar = () => {
    setEmpresa(null);
    setFacturas([]);
    setResultado(null);
  };

  return (
    <DiagnosticoContext.Provider
      value={{ empresa, setEmpresa, facturas, setFacturas, resultado, setResultado, reiniciar }}
    >
      {children}
    </DiagnosticoContext.Provider>
  );
}

export function useDiagnostico() {
  return useContext(DiagnosticoContext);
}
