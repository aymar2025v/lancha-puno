import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  SafeAreaView,
  ScrollView,
  Alert,
} from 'react-native';

// ============================================================
// Configuración
// ============================================================
const CAPACIDAD_MAXIMA = 20;
const UMBRAL_CASI_LLENA = 18; // aviso cuando quedan pocos asientos
const RUTA = 'Puno → Islas Uros';

// ============================================================
// Tema
// ============================================================
const COLORES = {
  fondo: '#f4f6f9',
  superficie: '#ffffff',
  textoPrincipal: '#0f172a',
  textoSecundario: '#475569',
  textoTerciario: '#64748b',
  primario: '#2563eb',
  exito: '#16a34a',
  advertencia: '#f59e0b',
  peligro: '#e11d48',
  barraFondo: '#e2e8f0',
  deshabilitado: '#cbd5e1',
};

const ESPACIOS = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
};

const estilos = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: COLORES.fondo },
  container: {
    flexGrow: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: ESPACIOS.lg,
  },
  ruta: {
    fontSize: 13,
    color: COLORES.textoTerciario,
    marginBottom: ESPACIOS.xs,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    color: COLORES.textoPrincipal,
    marginBottom: ESPACIOS.lg,
    textAlign: 'center',
  },
  contador: {
    fontSize: 56,
    fontWeight: 'bold',
    color: COLORES.textoPrincipal,
    marginBottom: ESPACIOS.md,
  },
  contadorTotal: { fontSize: 28, color: COLORES.textoTerciario },
  barraFondo: {
    width: '100%',
    height: 20,
    backgroundColor: COLORES.barraFondo,
    borderRadius: 10,
    overflow: 'hidden',
    marginBottom: ESPACIOS.sm,
  },
  barraRelleno: { height: '100%', borderRadius: 10 },
  porcentajeTexto: {
    fontSize: 13,
    color: COLORES.textoTerciario,
    marginBottom: ESPACIOS.sm,
  },
  estado: {
    fontSize: 16,
    color: COLORES.textoSecundario,
    marginTop: ESPACIOS.sm,
    marginBottom: ESPACIOS.lg,
    textAlign: 'center',
  },
  estadoAlerta: { color: COLORES.advertencia, fontWeight: 'bold' },
  estadoLlena: { color: COLORES.peligro, fontWeight: 'bold' },
  filaBotones: {
    flexDirection: 'row',
    gap: ESPACIOS.md,
    marginBottom: ESPACIOS.md,
  },
  boton: {
    paddingVertical: 14,
    paddingHorizontal: 22,
    borderRadius: 10,
    minWidth: 120,
    alignItems: 'center',
  },
  textoBoton: { color: '#ffffff', fontSize: 16, fontWeight: 'bold' },
  statsRow: {
    flexDirection: 'row',
    gap: ESPACIOS.lg,
    marginTop: ESPACIOS.lg,
    marginBottom: ESPACIOS.sm,
  },
  statBox: { alignItems: 'center', paddingHorizontal: ESPACIOS.md },
  statValor: { fontSize: 22, fontWeight: 'bold', color: COLORES.textoPrincipal },
  statEtiqueta: {
    fontSize: 12,
    color: COLORES.textoTerciario,
    marginTop: 2,
  },
  botonSecundario: {
    paddingVertical: 10,
    paddingHorizontal: 20,
    marginTop: ESPACIOS.sm,
  },
  textoSecundario: {
    color: COLORES.textoSecundario,
    fontSize: 15,
    textDecorationLine: 'underline',
  },
  textoDeshabilitado: { color: COLORES.deshabilitado },
});

// ============================================================
// Componente reutilizable: Botón
// ============================================================
function Boton({
  texto,
  onPress,
  color = COLORES.primario,
  deshabilitado = false,
  etiquetaAccesible,
}) {
  return (
    <TouchableOpacity
      style={[
        estilos.boton,
        { backgroundColor: deshabilitado ? COLORES.deshabilitado : color },
      ]}
      onPress={onPress}
      disabled={deshabilitado}
      activeOpacity={0.7}
      accessibilityRole="button"
      accessibilityLabel={etiquetaAccesible || texto}
      accessibilityState={{ disabled: deshabilitado }}
    >
      <Text style={estilos.textoBoton}>{texto}</Text>
    </TouchableOpacity>
  );
}

// ============================================================
// Componente principal
// ============================================================
export default function App() {
  const [pasajeros, setPasajeros] = useState(0);
  const [viajesCompletados, setViajesCompletados] = useState(0);

  // Valores derivados
  const porcentaje = Math.min((pasajeros / CAPACIDAD_MAXIMA) * 100, 100);
  const llena = pasajeros >= CAPACIDAD_MAXIMA;
  const casiLlena = pasajeros >= UMBRAL_CASI_LLENA && !llena;
  const asientosLibres = CAPACIDAD_MAXIMA - pasajeros;
  const colorBarra = llena
    ? COLORES.peligro
    : casiLlena
      ? COLORES.advertencia
      : COLORES.exito;
  const totalTransportados = viajesCompletados * CAPACIDAD_MAXIMA + pasajeros;

  // Acciones
  const abordar = () => {
    if (llena) {
      Alert.alert(
        'Lancha llena',
        `Se alcanzó la capacidad máxima de ${CAPACIDAD_MAXIMA} pasajeros. Cierra el viaje para continuar.`,
        [{ text: 'Entendido' }]
      );
      return;
    }
    const siguiente = pasajeros + 1;
    setPasajeros(siguiente);
    if (siguiente === CAPACIDAD_MAXIMA) {
      Alert.alert(
        '¡Capacidad completa!',
        `La lancha está llena con ${CAPACIDAD_MAXIMA} pasajeros. Pulsa "Siguiente viaje" para zarpar.`,
        [{ text: 'OK' }]
      );
    }
  };

  const bajar = () => setPasajeros((prev) => (prev > 0 ? prev - 1 : 0));

  const siguienteViaje = () => {
    if (pasajeros === 0) return;
    const pasajerosDelViaje = pasajeros;
    setViajesCompletados((prev) => prev + 1);
    setPasajeros(0);
    Alert.alert(
      'Viaje completado',
      `Viaje #${viajesCompletados + 1} cerrado con ${pasajerosDelViaje} pasajeros. La lancha está lista para el siguiente.`,
      [{ text: 'Excelente' }]
    );
  };

  const reiniciarTodo = () => {
    Alert.alert(
      '¿Reiniciar todo?',
      'Se pondrán a cero los pasajeros y el contador de viajes completados.',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Reiniciar',
          style: 'destructive',
          onPress: () => {
            setPasajeros(0);
            setViajesCompletados(0);
          },
        },
      ]
    );
  };

  return (
    <SafeAreaView style={estilos.safeArea}>
      <ScrollView contentContainerStyle={estilos.container}>
        <Text style={estilos.ruta}>{RUTA}</Text>
        <Text style={estilos.titulo}>Lancha Puno → Islas Uros</Text>

        <Text style={estilos.contador}>
          {pasajeros}
          <Text style={estilos.contadorTotal}> / {CAPACIDAD_MAXIMA}</Text>
        </Text>

        <View
          style={estilos.barraFondo}
          accessibilityLabel={`Progreso: ${Math.round(porcentaje)} por ciento de ocupación`}
        >
          <View
            style={[
              estilos.barraRelleno,
              { width: `${porcentaje}%`, backgroundColor: colorBarra },
            ]}
          />
        </View>
        <Text style={estilos.porcentajeTexto}>
          {Math.round(porcentaje)}% de ocupación
        </Text>

        <Text
          style={[
            estilos.estado,
            llena && estilos.estadoLlena,
            casiLlena && estilos.estadoAlerta,
          ]}
        >
          {llena
            ? '⛔ Lancha llena — listo para zarpar'
            : casiLlena
              ? `⚠️ Quedan solo ${asientosLibres} asientos`
              : `Quedan ${asientosLibres} asientos disponibles`}
        </Text>

        <View style={estilos.filaBotones}>
          <Boton
            texto="Baja uno"
            onPress={bajar}
            color={COLORES.textoSecundario}
            deshabilitado={pasajeros === 0}
            etiquetaAccesible="Bajar un pasajero"
          />
          <Boton
            texto="Aborda uno"
            onPress={abordar}
            color={COLORES.primario}
            deshabilitado={llena}
            etiquetaAccesible="Abordar un pasajero"
          />
        </View>

        <TouchableOpacity
          style={estilos.botonSecundario}
          onPress={siguienteViaje}
          disabled={pasajeros === 0}
          accessibilityRole="button"
          accessibilityLabel="Cerrar el viaje actual y reiniciar pasajeros"
          accessibilityState={{ disabled: pasajeros === 0 }}
        >
          <Text
            style={[
              estilos.textoSecundario,
              pasajeros === 0 && estilos.textoDeshabilitado,
            ]}
          >
            Siguiente viaje
          </Text>
        </TouchableOpacity>

        <View style={estilos.statsRow}>
          <View style={estilos.statBox}>
            <Text style={estilos.statValor}>{viajesCompletados}</Text>
            <Text style={estilos.statEtiqueta}>viajes completados</Text>
          </View>
          <View style={estilos.statBox}>
            <Text style={estilos.statValor}>{totalTransportados}</Text>
            <Text style={estilos.statEtiqueta}>pasajeros totales</Text>
          </View>
        </View>

        <TouchableOpacity
          style={estilos.botonSecundario}
          onPress={reiniciarTodo}
          accessibilityRole="button"
          accessibilityLabel="Reiniciar todos los contadores"
        >
          <Text style={estilos.textoSecundario}>Reiniciar todo</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}