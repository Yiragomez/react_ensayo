import { useEffect, useRef, useState } from "react";
import { useProyecto } from "./context/ProyectoContext";

import { Header } from "./components/comun/Header";
import { Sidebar } from "./components/comun/Sidebar";
import { Login } from "./tumed-auth";

import { InicioUsuario } from "./components/usuario/InicioUsuario";
import { BuscarMedicamento } from "./components/usuario/BuscarMedicamento";
import { Favoritos } from "./components/usuario/Favoritos";
import { FarmaciasCercanas } from "./components/usuario/FarmaciasCercanas";
import { DetalleMedicamento } from "./components/usuario/DetalleMedicamento";
import { PerfilUsuario } from "./components/usuario/PerfilUsuario";
import { Ofertas } from "./components/usuario/Ofertas";
import { Contacto } from "./components/usuario/Contacto";
import { Notificaciones } from "./components/comun/Notificaciones";

import { DashboardFarmacia } from "./components/farmacia/DashboardFarmacia";
import { InventarioFarmacia } from "./components/farmacia/InventarioFarmacia";
import { DisponibilidadMedicamentos } from "./components/farmacia/DisponibilidadMedicamentos";
import { PerfilFarmacia } from "./components/farmacia/PerfilFarmacia";

import { DashboardAdministrador } from "./components/administrador/DashboardAdministrador";
import { GestionMedicamentos } from "./components/administrador/GestionMedicamentos";
import { GestionFarmacias } from "./components/administrador/GestionFarmacias";
import { GestionUsuarios } from "./components/administrador/GestionUsuarios";
import { GestionRoles } from "./components/administrador/GestionRoles";
import { AprobacionFarmacias } from "./components/administrador/AprobacionFarmacias";

import "./App.css";

function App() {
  const {
    usuario,
    medicamentoSeleccionado,
    isAuthenticated,
  } = useProyecto();

  /*
   * VISTA INICIAL SEGÚN EL ROL
   */
  const vistaInicial =
    usuario?.rol === "farmacia"
      ? "dashboard-farmacia"
      : usuario?.rol === "administrador"
      ? "dashboard-admin"
      : "inicio";

  const [vista, setVista] = useState(vistaInicial);
  const [menuAbierto, setMenuAbierto] = useState(false);
  const previousSelection = useRef<typeof medicamentoSeleccionado>(null);

  useEffect(() => {
    if (usuario?.rol === "farmacia") {
      setVista("dashboard-farmacia");
      return;
    }

    if (usuario?.rol === "administrador") {
      setVista("dashboard-admin");
      return;
    }

    setVista("inicio");
  }, [usuario?.rol]);

  useEffect(() => {
    if (usuario?.rol !== "cliente") {
      previousSelection.current = medicamentoSeleccionado;
      return;
    }

    const hadSelection = previousSelection.current !== null;
    const hasSelection = medicamentoSeleccionado !== null;

    if (!hadSelection && hasSelection) {
      setVista("detalle");
    }

    if (hadSelection && !hasSelection && vista === "detalle") {
      setVista("inicio");
    }

    previousSelection.current = medicamentoSeleccionado;
  }, [usuario?.rol, medicamentoSeleccionado, vista]);

  /*
   * CAMBIAR VISTA
   */
  const cambiarVista = (nuevaVista: string) => {
    setVista(nuevaVista);
    setMenuAbierto(false); // el menú desplegable se cierra al elegir una opción
  };

  /*
   * MOSTRAR CONTENIDO
   */
  const mostrarContenido = () => {

    /* ========================= */
    /* USUARIO */
    /* ========================= */

    if (usuario?.rol === "cliente") {

      if (vista === "inicio") {
        return <InicioUsuario cambiarVista={cambiarVista} />;
      }

      if (vista === "buscar") {
        return <BuscarMedicamento />;
      }

      if (vista === "favoritos") {
        return <Favoritos />;
      }

      if (vista === "perfil-usuario") {
        return <PerfilUsuario />;
      }

      if (vista === "ofertas") {
        return <Ofertas />;
      }

      if (vista === "contacto") {
        return <Contacto />;
      }

      if (vista === "farmacias") {
        return <FarmaciasCercanas />;
      }

      if (vista === "notificaciones") {
        return <Notificaciones />;
      }

      /*
       * DETALLE DEL MEDICAMENTO
       */
      if (
        vista === "detalle" &&
        medicamentoSeleccionado
      ) {
        return <DetalleMedicamento />;
      }

      /*
       * SI NO EXISTE LA VISTA,
       * VOLVEMOS AL INICIO
       */
      return <InicioUsuario cambiarVista={cambiarVista} />;
    }

    /* ========================= */
    /* FARMACIA */
    /* ========================= */

    if (usuario?.rol === "farmacia") {

      if (vista === "dashboard-farmacia") {
        return <DashboardFarmacia />;
      }

      if (vista === "inventario") {
        return <InventarioFarmacia />;
      }

      if (vista === "disponibilidad") {
        return <DisponibilidadMedicamentos />;
      }

      if (vista === "perfil-farmacia") {
        return <PerfilFarmacia />;
      }

      return <DashboardFarmacia />;
    }

    /* ========================= */
    /* ADMINISTRADOR */
    /* ========================= */

    if (usuario?.rol === "administrador") {

      if (vista === "dashboard-admin") {
        return <DashboardAdministrador />;
      }

      if (vista === "gestion-medicamentos") {
        return <GestionMedicamentos />;
      }

      if (vista === "gestion-farmacias") {
        return <GestionFarmacias />;
      }

      if (vista === "gestion-usuarios") {
        return <GestionUsuarios />;
      }

      if (vista === "gestion-roles") {
        return <GestionRoles />;
      }

      if (vista === "aprobar-farmacias") {
        return <AprobacionFarmacias />;
      }

      return <DashboardAdministrador />;
    }

    /*
     * SI NO HAY USUARIO
     */
    return (
      <div className="empty-message">

        <span>
          👤
        </span>

        <h3>
          No hay una sesión activa
        </h3>

        <p>
          No se encontró información del usuario.
        </p>

      </div>
    );
  };

  if (!isAuthenticated || !usuario) {
    return <Login />;
  }

  return (
    <div className="app">

      {/* HEADER */}
      <Header
        cambiarVista={cambiarVista}
        menuAbierto={menuAbierto}
        alternarMenu={() => setMenuAbierto((abierto) => !abierto)}
      />

      {/* ESTRUCTURA PRINCIPAL */}
      <div className="app-body">

        {/* MENÚ */}
        <Sidebar
          vista={vista}
          cambiarVista={cambiarVista}
          abierto={menuAbierto}
          cerrar={() => setMenuAbierto(false)}
        />

        {/* CONTENIDO */}
        <main className="main-content">

          {mostrarContenido()}

        </main>

      </div>

    </div>
  );
}

export default App;
