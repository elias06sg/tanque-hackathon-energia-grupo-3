// Fotos de Unsplash (licencia libre: uso comercial sin permiso ni crédito obligatorio).
// Se enlazan desde su servidor de imágenes, que las entrega en el tamaño pedido.
const foto = (id, ancho = 1600) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${ancho}&q=75`;

export const FOTOS = {
  plantaTextil: foto('1610891015188-5369212db097'), // fábrica textil con maquinaria
  motor: foto('1563456020111-f02d832ae94c'), // motor de inducción: genera reactiva
  lineaFabrica: foto('1716191300020-b52dec5b70a8'), // línea de equipos en una fábrica
  tableroControl: foto('1780034766312-73825064806c'), // tablero de control industrial abierto
  electricistaCasco: foto('1621905251189-08b45d6a269e'), // electricista con casco en un tablero
  multimetro: foto('1758101755915-462eddc23f57'), // medición con multímetro en un cuadro
  tecnicoEquipo: foto('1748347687685-5613deb470ec'), // técnico revisando un equipo
  inspeccion: foto('1748347084012-075796185d56'), // inspección de equipos en planta
};
