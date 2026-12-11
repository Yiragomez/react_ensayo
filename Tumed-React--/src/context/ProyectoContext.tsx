import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { medicamentos as medicamentosSeed } from "../data/medicamentos";

export interface Usuario {
  id: number;
  nombre: string;
  correo: string;
  rol: "cliente" | "farmacia" | "administrador";
}

export interface Medicamento {
  id: number;
  nombre: string;
  principioActivo: string;
  presentacion: string;
  precio: number;
  disponible: boolean;

  // Campos opcionales (no afectan a las pantallas que ya existían)
  marcas?: string[];
  categoria?: string;
  imagen?: string;
  descripcion?: string;
  usos?: string;
  advertencias?: string;
  requiereFormula?: boolean;
}

export interface Oferta {
  id: number;
  titulo: string;
  descripcion: string;
  farmacia: string;
  descuento: string;
  vigencia: string;
}

export interface Farmacia {
  id: number;
  nombre: string;
  direccion: string;
  distancia: number;
  abierta: boolean;
  telefono: string;
}

export type EstadoCuenta = "activa" | "pendiente" | "rechazada";

export interface Cuenta {
  id: number;
  nombre: string;
  correo: string;
  password: string;
  telefono: string;
  ubicacion: string;
  rol: Usuario["rol"];
  estado: EstadoCuenta;
  fechaRegistro: string;
  observacion?: string;
  /** Las cuentas protegidas (administrador) no se pueden editar ni eliminar. */
  protegida?: boolean;
}

export interface DatosRegistro {
  nombre: string;
  correo: string;
  password: string;
  telefono: string;
  ubicacion: string;
  rol: "cliente" | "farmacia";
}

export interface ResultadoOperacion {
  ok: boolean;
  mensaje?: string;
}

const CLAVE_CUENTAS = "tumed_cuentas_v1";

const CUENTAS_INICIALES: Cuenta[] = [
  {
    id: 1,
    nombre: "Cliente TUMED",
    correo: "cliente@tumed.com",
    password: "cliente123",
    telefono: "",
    ubicacion: "Bogotá, Colombia",
    rol: "cliente",
    estado: "activa",
    fechaRegistro: "2026-01-01T00:00:00.000Z",
  },
  {
    id: 2,
    nombre: "Farmacia TUMED",
    correo: "farmacia@tumed.com",
    password: "farmacia123",
    telefono: "300 000 0000",
    ubicacion: "Calle 80 # 20-30, Bogotá",
    rol: "farmacia",
    estado: "activa",
    fechaRegistro: "2026-01-01T00:00:00.000Z",
  },
  {
    id: 3,
    nombre: "Administrador TUMED",
    correo: "admin@tumed.com",
    password: "admin123",
    telefono: "",
    ubicacion: "Bogotá, Colombia",
    rol: "administrador",
    estado: "activa",
    fechaRegistro: "2026-01-01T00:00:00.000Z",
    protegida: true,
  },
];

function cargarCuentas(): Cuenta[] {
  try {
    const guardado = localStorage.getItem(CLAVE_CUENTAS);

    if (guardado) {
      const datos = JSON.parse(guardado) as Cuenta[];

      if (Array.isArray(datos)) {
        const admin = CUENTAS_INICIALES.find((cuenta) => cuenta.protegida);
        const resto = datos.filter((cuenta) => !cuenta.protegida);

        return admin ? [admin, ...resto] : resto;
      }
    }
  } catch {
    // Sin almacenamiento disponible: se usan las cuentas iniciales.
  }

  return CUENTAS_INICIALES;
}

interface ProyectoContextType {
  usuario: Usuario | null;
  ubicacion: string;
  busqueda: string;
  medicamentoSeleccionado: Medicamento | null;
  favoritos: Medicamento[];
  notificaciones: number;
  farmacias: Farmacia[];
  catalogoMedicamentos: Medicamento[];
  ofertas: Oferta[];
  busquedasRecientes: string[];
  isAuthenticated: boolean;
  cuentas: Cuenta[];

  registrarCuenta: (datos: DatosRegistro) => ResultadoOperacion;
  actualizarCuenta: (
    id: number,
    cambios: Partial<Pick<Cuenta, "nombre" | "correo" | "telefono" | "ubicacion" | "observacion">>
  ) => ResultadoOperacion;
  eliminarCuenta: (id: number) => void;
  cambiarRolCuenta: (id: number, rol: "cliente" | "farmacia") => void;
  resolverFarmacia: (id: number, estado: "activa" | "rechazada", observacion?: string) => void;
  iniciarSesion: (email: string, password: string, rol?: Usuario["rol"]) => ResultadoOperacion;

  setUsuario: (usuario: Usuario | null) => void;
  setUbicacion: (ubicacion: string) => void;
  setBusqueda: (busqueda: string) => void;
  seleccionarMedicamento: (medicamento: Medicamento | null) => void;
  agregarFavorito: (medicamento: Medicamento) => void;
  agregarMedicamento: (medicamento: Medicamento) => void;
  eliminarMedicamento: (id: number) => void;
  alternarDisponibilidad: (id: number) => void;
  agregarOferta: (oferta: Oferta) => void;
  eliminarOferta: (id: number) => void;
  login: (email: string, password: string, rol?: Usuario["rol"]) => boolean;
  logout: () => void;
}

const ProyectoContext = createContext<ProyectoContextType | undefined>(
  undefined
);

export function ProyectoProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [usuario, setUsuario] = useState<Usuario | null>(null);
  const [ubicacion, setUbicacion] = useState("Bogotá, Colombia");
  const [busqueda, setBusquedaState] = useState("");
  const [medicamentoSeleccionado, setMedicamentoSeleccionado] =useState<Medicamento | null>(null);
  const [favoritos, setFavoritos] = useState<Medicamento[]>([]);
  const [notificaciones] = useState(3);
  const [catalogoMedicamentos, setCatalogoMedicamentos] = useState<Medicamento[]>(medicamentosSeed);
  const [ofertas, setOfertas] = useState<Oferta[]>([
    {
      id: 1,
      titulo: "10% en Paracetamol",
      descripcion: "Descuento por compra de 2 o más cajas.",
      farmacia: "Farmacia TUMED",
      descuento: "10%",
      vigencia: "Vence hoy",
    },
    {
      id: 2,
      titulo: "15% en Ibuprofeno",
      descripcion: "Promoción exclusiva para clientes premium.",
      farmacia: "Farmacia Central",
      descuento: "15%",
      vigencia: "Hasta el viernes",
    },
    {
      id: 3,
      titulo: "5% en Metformina",
      descripcion: "Ahorro del 5% en medicamentos de control.",
      farmacia: "Farmacia Salud",
      descuento: "5%",
      vigencia: "Vigente esta semana",
    },
  ]);
  const [busquedasRecientes, setBusquedasRecientes] = useState<string[]>([
    "Ibuprofeno",
    "Paracetamol",
    "Vitamina C",
  ]);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [cuentas, setCuentas] = useState<Cuenta[]>(cargarCuentas);

  useEffect(() => {
    try {
      localStorage.setItem(CLAVE_CUENTAS, JSON.stringify(cuentas));
    } catch {
      // Sin almacenamiento disponible: los datos duran lo que dure la sesión.
    }
  }, [cuentas]);
  const [farmacias] = useState<Farmacia[]>([
    {
      id: 1,
      nombre: "Farmacia TUMED",
      direccion: "Calle 80 # 20-30",
      distancia: 0.8,
      abierta: true,
      telefono: "300 000 0000",
    },
    {
      id: 2,
      nombre: "Farmacia Central",
      direccion: "Carrera 15 # 72-10",
      distancia: 1.2,
      abierta: true,
      telefono: "301 000 0000",
    },
    {
      id: 3,
      nombre: "Farmacia Salud",
      direccion: "Carrera 30 # 45-20",
      distancia: 2.1,
      abierta: false,
      telefono: "302 000 0000",
    },
  ]);

  const seleccionarMedicamento = (medicamento: Medicamento | null) => {setMedicamentoSeleccionado(medicamento);
};

  const setBusqueda = (valor: string) => {
    setBusquedaState(valor);

    if (!valor.trim()) {
      return;
    }

    const texto = valor.trim();
    setBusquedasRecientes((actuales) => {
      const filtrado = actuales.filter(
        (item) => item.toLowerCase() !== texto.toLowerCase()
      );

      return [texto, ...filtrado].slice(0, 5);
    });
  };

  const agregarFavorito = (medicamento: Medicamento) => {
    setFavoritos((actuales) => {
      const existe = actuales.some(
        (item) => item.id === medicamento.id
      );

      if (existe) {
        return actuales.filter(
          (item) => item.id !== medicamento.id
        );
      }

      return [...actuales, medicamento];
    });
  };

  const agregarMedicamento = (medicamento: Medicamento) => {
    setCatalogoMedicamentos((actuales) => [medicamento, ...actuales]);
  };

  const eliminarMedicamento = (id: number) => {
    setCatalogoMedicamentos((actuales) =>
      actuales.filter((medicamento) => medicamento.id !== id)
    );
  };

  const alternarDisponibilidad = (id: number) => {
    setCatalogoMedicamentos((actuales) =>
      actuales.map((medicamento) =>
        medicamento.id === id
          ? { ...medicamento, disponible: !medicamento.disponible }
          : medicamento
      )
    );
  };

  const agregarOferta = (oferta: Oferta) => {
    setOfertas((actuales) => [oferta, ...actuales]);
  };

  const eliminarOferta = (id: number) => {
    setOfertas((actuales) => actuales.filter((oferta) => oferta.id !== id));
  };

  const correoEnUso = (correo: string, ignorarId?: number) =>
    cuentas.some(
      (cuenta) =>
        cuenta.id !== ignorarId &&
        cuenta.correo.trim().toLowerCase() === correo.trim().toLowerCase()
    );

  const registrarCuenta = (datos: DatosRegistro): ResultadoOperacion => {
    if (correoEnUso(datos.correo)) {
      return { ok: false, mensaje: "Ya existe una cuenta con ese correo electrónico." };
    }

    const nueva: Cuenta = {
      id: cuentas.reduce((max, cuenta) => Math.max(max, cuenta.id), 0) + 1,
      nombre: datos.nombre.trim(),
      correo: datos.correo.trim().toLowerCase(),
      password: datos.password,
      telefono: datos.telefono.trim(),
      ubicacion: datos.ubicacion.trim(),
      rol: datos.rol,
      // Las farmacias deben ser verificadas por el administrador.
      estado: datos.rol === "farmacia" ? "pendiente" : "activa",
      fechaRegistro: new Date().toISOString(),
    };

    setCuentas((actuales) => [...actuales, nueva]);
    return { ok: true };
  };

  const actualizarCuenta: ProyectoContextType["actualizarCuenta"] = (id, cambios) => {
    if (cambios.correo !== undefined && correoEnUso(cambios.correo, id)) {
      return { ok: false, mensaje: "Ya existe otra cuenta con ese correo electrónico." };
    }

    setCuentas((actuales) =>
      actuales.map((cuenta) =>
        cuenta.id === id && !cuenta.protegida
          ? {
              ...cuenta,
              ...cambios,
              correo: (cambios.correo ?? cuenta.correo).trim().toLowerCase(),
            }
          : cuenta
      )
    );
    return { ok: true };
  };

  const eliminarCuenta = (id: number) => {
    setCuentas((actuales) =>
      actuales.filter((cuenta) => cuenta.id !== id || cuenta.protegida)
    );
  };

  const cambiarRolCuenta = (id: number, rol: "cliente" | "farmacia") => {
    setCuentas((actuales) =>
      actuales.map((cuenta) =>
        cuenta.id === id && !cuenta.protegida && cuenta.rol !== rol
          ? {
              ...cuenta,
              rol,
              // Pasar a farmacia exige verificarla; pasar a usuario no.
              estado: rol === "farmacia" ? "pendiente" : "activa",
            }
          : cuenta
      )
    );
  };

  const resolverFarmacia = (
    id: number,
    estado: "activa" | "rechazada",
    observacion?: string
  ) => {
    setCuentas((actuales) =>
      actuales.map((cuenta) =>
        cuenta.id === id && cuenta.rol === "farmacia"
          ? { ...cuenta, estado, observacion: observacion?.trim() || cuenta.observacion }
          : cuenta
      )
    );
  };

  const iniciarSesion = (
    email: string,
    password: string,
    rol?: Usuario["rol"]
  ): ResultadoOperacion => {
    const correo = email.trim().toLowerCase();
    const cuenta = cuentas.find((item) => item.correo.toLowerCase() === correo);

    if (!cuenta || cuenta.password !== password || (rol && cuenta.rol !== rol)) {
      return {
        ok: false,
        mensaje: "Correo o contraseña incorrectos, o no corresponden a este tipo de acceso.",
      };
    }

    if (cuenta.estado === "pendiente") {
      return {
        ok: false,
        mensaje:
          "Tu farmacia está pendiente de aprobación. Podrás ingresar cuando el administrador la verifique.",
      };
    }

    if (cuenta.estado === "rechazada") {
      return {
        ok: false,
        mensaje: "La solicitud de tu farmacia fue rechazada. Comunícate con el administrador.",
      };
    }

    setUsuario({
      id: cuenta.id,
      nombre: cuenta.nombre,
      correo: cuenta.correo,
      rol: cuenta.rol,
    });
    setIsAuthenticated(true);
    return { ok: true };
  };

  const login = (email: string, password: string, rol?: Usuario["rol"]) =>
    iniciarSesion(email, password, rol).ok;

  const logout = () => {
    setUsuario(null);
    setIsAuthenticated(false);
  };

  return (
    <ProyectoContext.Provider
      value={{
        usuario,
        ubicacion,
        busqueda,
        medicamentoSeleccionado,
        favoritos,
        notificaciones,
        farmacias,
        catalogoMedicamentos,
        ofertas,
        busquedasRecientes,
        isAuthenticated,

        setUsuario,
        setUbicacion,
        setBusqueda,
        seleccionarMedicamento,
        agregarFavorito,
        agregarMedicamento,
        eliminarMedicamento,
        alternarDisponibilidad,
        agregarOferta,
        eliminarOferta,
        cuentas,
        registrarCuenta,
        actualizarCuenta,
        eliminarCuenta,
        cambiarRolCuenta,
        resolverFarmacia,
        iniciarSesion,
        login,
        logout,
      }}
    >
      {children}
    </ProyectoContext.Provider>
  );
}

export function useProyecto() {
  const context = useContext(ProyectoContext);

  if (!context) {
    throw new Error(
      "useProyecto debe utilizarse dentro de ProyectoProvider"
    );
  }

  return context;
}