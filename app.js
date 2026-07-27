import { createClient } from "@supabase/supabase-js";

/* =========================================================
   CONFIGURACIÓN DE SUPABASE
   ========================================================= */

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabasePublicKey =
  import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;

if (!supabaseUrl || !supabasePublicKey) {
  throw new Error(
    "Faltan las variables de Supabase en el archivo .env"
  );
}

const supabaseClient = createClient(
  supabaseUrl,
  supabasePublicKey
);

/* =========================================================
   ELEMENTOS DEL DOM
   ========================================================= */

const elementos = {
  apariencia: {
    selector: document.querySelector("#selectorTema"),
    metaColor: document.querySelector("#metaColorTema")
  },

  personalizacion: {
    formulario: document.querySelector(
      "#formularioPersonalizacion"
    ),
    colorPrincipal: document.querySelector(
      "#colorPrincipalUsuario"
    ),
    colorSecundario: document.querySelector(
      "#colorSecundarioUsuario"
    ),
    colorBotones: document.querySelector(
      "#colorBotonesUsuario"
    ),
    colorFondo: document.querySelector("#colorFondoUsuario"),
    valorPrincipal: document.querySelector(
      "#valorColorPrincipal"
    ),
    valorSecundario: document.querySelector(
      "#valorColorSecundario"
    ),
    valorBotones: document.querySelector(
      "#valorColorBotones"
    ),
    valorFondo: document.querySelector("#valorColorFondo"),
    vistaPrevia: document.querySelector(
      "#vistaPreviaPersonalizacion"
    ),
    botonGuardar: document.querySelector(
      "#botonGuardarPersonalizacion"
    ),
    botonDescartar: document.querySelector(
      "#botonDescartarPersonalizacion"
    ),
    botonRestaurar: document.querySelector(
      "#botonRestaurarColores"
    ),
    mensaje: document.querySelector("#mensajePersonalizacion")
  },

  navegacion: {
    botonMenu: document.querySelector("#botonMenu"),
    botonCerrar: document.querySelector("#botonCerrar"),
    fondoMenu: document.querySelector("#fondoMenu"),
    enlaces: document.querySelectorAll(".enlace-menu"),
    vistas: document.querySelectorAll(".vista"),
    titulo: document.querySelector("#tituloVista"),
    subtitulo: document.querySelector("#subtituloVista")
  },

  autenticacion: {
    pantalla: document.querySelector("#pantallaAuth"),
    elementosApp: document.querySelectorAll(".elemento-app"),
    formulario: document.querySelector("#formularioAuth"),
    titulo: document.querySelector("#tituloAuth"),
    boton: document.querySelector("#botonAuth"),
    mensaje: document.querySelector("#mensajeAuth"),
    campoNombre: document.querySelector("#campoNombre"),
    nombre: document.querySelector("#nombreAuth"),
    email: document.querySelector("#emailAuth"),
    password: document.querySelector("#passwordAuth"),
    pestanas: document.querySelectorAll(".auth-pestana"),
    usuarioEmail: document.querySelector("#usuarioEmail"),
    botonSalir: document.querySelector("#botonSalir")
  },

  movimientos: {
    botonAgregar: document.querySelector("#botonAgregarMovimiento"),
    formulario: document.querySelector("#formularioMovimiento"),
    tituloFormulario: document.querySelector(
      "#tituloFormularioMovimiento"
    ),
    descripcion: document.querySelector("#descripcionMovimiento"),
    monto: document.querySelector("#montoMovimiento"),
    etiquetaMonto: document.querySelector(
      "#etiquetaMontoMovimiento"
    ),
    fecha: document.querySelector("#fechaMovimiento"),
    tipo: document.querySelector("#tipoMovimiento"),
    categoria: document.querySelector("#categoriaMovimiento"),
    medioPago: document.querySelector("#medioPagoMovimiento"),
    compraEnCuotas: document.querySelector("#compraEnCuotas"),
    ayudaCuotas: document.querySelector("#ayudaCuotas"),
    camposCuotas: document.querySelector("#camposCuotas"),
    cantidadCuotas: document.querySelector("#cantidadCuotas"),
    resumenCuotas: document.querySelector("#resumenCuotas"),
    botonGuardar: document.querySelector(
      "#botonGuardarMovimiento"
    ),
    botonCancelar: document.querySelector(
      "#botonCancelarEdicion"
    ),
    lista: document.querySelector("#listaMovimientos"),
    cantidad: document.querySelector("#cantidadMovimientos"),
    totalIngresos: document.querySelector("#totalIngresos"),
    totalGastos: document.querySelector("#totalGastos"),
    balance: document.querySelector("#balanceFinanciero"),
    saldoResumen: document.querySelector("#saldoResumen")
  },

  filtros: {
    mes: document.querySelector("#filtroMes"),
    tipo: document.querySelector("#filtroTipo"),
    categoria: document.querySelector("#filtroCategoria"),
    medio: document.querySelector("#filtroMedio"),
    botonLimpiar: document.querySelector("#botonLimpiarFiltros")
  },

  mediosPago: {
    botonNuevo: document.querySelector("#botonNuevoMedio"),
    formulario: document.querySelector("#formularioMedio"),
    nombre: document.querySelector("#nombreMedio"),
    tipo: document.querySelector("#tipoMedio"),
    ultimos4: document.querySelector("#ultimos4Medio"),
    color: document.querySelector("#colorMedio"),
    mensaje: document.querySelector("#mensajeMedio"),
    lista: document.querySelector("#listaMediosPago")
  },

  rutina: {
    tareasResumen: document.querySelector("#tareasResumen"),
    progresoResumen: document.querySelector(
      "#progresoRutinaResumen"
    ),
    mensajeResumen: document.querySelector(
      "#mensajeRutinaResumen"
    ),
    botonAgregar: document.querySelector("#botonAgregarTarea"),
    porcentaje: document.querySelector("#porcentajeRutina"),
    barraProgreso: document.querySelector(
      "#barraProgresoRutina"
    ),
    completadas: document.querySelector("#tareasCompletadas"),
    textoCompletadas: document.querySelector(
      "#textoTareasCompletadas"
    ),
    pendientes: document.querySelector("#tareasPendientes"),
    textoPendientes: document.querySelector(
      "#textoTareasPendientes"
    ),
    tituloDia: document.querySelector("#tituloDiaRutina"),
    fechaSeleccionada: document.querySelector(
      "#fechaRutinaSeleccionada"
    ),
    botonHoy: document.querySelector("#botonHoyRutina"),
    filtroEstado: document.querySelector("#filtroEstadoTarea"),
    filtroCategoria: document.querySelector(
      "#filtroCategoriaTarea"
    ),
    lista: document.querySelector("#listaTareas"),
    formulario: document.querySelector("#formularioTarea"),
    tituloFormulario: document.querySelector(
      "#tituloFormularioTarea"
    ),
    nombre: document.querySelector("#nombreTarea"),
    fecha: document.querySelector("#fechaTarea"),
    hora: document.querySelector("#horaTarea"),
    categoria: document.querySelector("#categoriaTarea"),
    prioridad: document.querySelector("#prioridadTarea"),
    botonGuardar: document.querySelector("#botonGuardarTarea"),
    botonCancelar: document.querySelector("#botonCancelarTarea")
  },

  gimnasio: {
    entrenamientoResumen: document.querySelector(
      "#entrenamientoResumen"
    ),
    detalleResumen: document.querySelector(
      "#detalleGimnasioResumen"
    ),
    botonAgregar: document.querySelector(
      "#botonAgregarEjercicio"
    ),
    porcentaje: document.querySelector("#porcentajeGimnasio"),
    barraProgreso: document.querySelector(
      "#barraProgresoGimnasio"
    ),
    completados: document.querySelector(
      "#ejerciciosCompletados"
    ),
    textoCompletados: document.querySelector(
      "#textoEjerciciosCompletados"
    ),
    seriesTotales: document.querySelector("#seriesTotales"),
    textoSeries: document.querySelector("#textoSeriesTotales"),
    tituloDia: document.querySelector("#tituloDiaGimnasio"),
    fechaSeleccionada: document.querySelector(
      "#fechaGimnasioSeleccionada"
    ),
    botonHoy: document.querySelector("#botonHoyGimnasio"),
    filtroEstado: document.querySelector(
      "#filtroEstadoEjercicio"
    ),
    filtroGrupo: document.querySelector(
      "#filtroGrupoEjercicio"
    ),
    lista: document.querySelector("#listaEjercicios"),
    formulario: document.querySelector("#formularioEjercicio"),
    tituloFormulario: document.querySelector(
      "#tituloFormularioEjercicio"
    ),
    nombre: document.querySelector("#nombreEjercicio"),
    fecha: document.querySelector("#fechaEjercicio"),
    grupo: document.querySelector("#grupoEjercicio"),
    series: document.querySelector("#seriesEjercicio"),
    repeticiones: document.querySelector(
      "#repeticionesEjercicio"
    ),
    peso: document.querySelector("#pesoEjercicio"),
    botonGuardar: document.querySelector(
      "#botonGuardarEjercicio"
    ),
    botonCancelar: document.querySelector(
      "#botonCancelarEjercicio"
    )
  },

  alimentacion: {
    proximaComidaResumen: document.querySelector(
      "#proximaComidaResumen"
    ),
    detalleResumen: document.querySelector(
      "#detalleAlimentacionResumen"
    ),
    botonAgregar: document.querySelector("#botonAgregarComida"),
    porcentaje: document.querySelector(
      "#porcentajeAlimentacion"
    ),
    barraProgreso: document.querySelector(
      "#barraProgresoAlimentacion"
    ),
    consumidas: document.querySelector("#comidasConsumidas"),
    textoConsumidas: document.querySelector(
      "#textoComidasConsumidas"
    ),
    calorias: document.querySelector(
      "#caloriasPlanificadas"
    ),
    textoCalorias: document.querySelector(
      "#textoCaloriasPlanificadas"
    ),
    tituloDia: document.querySelector(
      "#tituloDiaAlimentacion"
    ),
    fechaSeleccionada: document.querySelector(
      "#fechaAlimentacionSeleccionada"
    ),
    botonHoy: document.querySelector(
      "#botonHoyAlimentacion"
    ),
    filtroEstado: document.querySelector(
      "#filtroEstadoComida"
    ),
    filtroTipo: document.querySelector("#filtroTipoComida"),
    lista: document.querySelector("#listaComidas"),
    formulario: document.querySelector("#formularioComida"),
    tituloFormulario: document.querySelector(
      "#tituloFormularioComida"
    ),
    nombre: document.querySelector("#nombreComida"),
    fecha: document.querySelector("#fechaComida"),
    hora: document.querySelector("#horaComida"),
    tipo: document.querySelector("#tipoComida"),
    caloriasFormulario: document.querySelector(
      "#caloriasComida"
    ),
    proteinas: document.querySelector("#proteinasComida"),
    botonGuardar: document.querySelector("#botonGuardarComida"),
    botonCancelar: document.querySelector(
      "#botonCancelarComida"
    )
  }
};

/* =========================================================
   ESTADO DE LA APLICACIÓN
   ========================================================= */

const coloresPersonalizadosPredeterminados = Object.freeze({
  principal: "#285a7b",
  secundario: "#8b7cdd",
  botones: "#4b5563",
  fondo: "#f6f3ed"
});

const estado = {
  usuarioId: undefined,
  modoAuth: "iniciar",
  preferenciasColores: {
    ...coloresPersonalizadosPredeterminados
  },
  temaServidor: null,
  movimientos: [],
  mediosPago: [],
  tareas: [],
  ejercicios: [],
  comidas: [],
  filtroMesInicializado: false,
  movimientoEditandoId: null,
  tareaEditandoId: null,
  ejercicioEditandoId: null,
  comidaEditandoId: null
};

const nombresVistas = {
  resumen: {
    titulo: "Resumen",
    subtitulo: "Tu centro de organización personal"
  },
  finanzas: {
    titulo: "Finanzas",
    subtitulo: "Ingresos, gastos y objetivos"
  },
  rutina: {
    titulo: "Rutina diaria",
    subtitulo: "Organizá tus actividades"
  },
  gimnasio: {
    titulo: "Gimnasio",
    subtitulo: "Seguimiento de entrenamientos"
  },
  alimentacion: {
    titulo: "Alimentación",
    subtitulo: "Planificá tus comidas"
  },
  personalizacion: {
    titulo: "Personalización",
    subtitulo: "Elegí los colores de tu espacio"
  }
};

const nombresTiposMedio = {
  tarjeta_credito: "Crédito",
  tarjeta_debito: "Débito",
  cuenta_bancaria: "Cuenta bancaria",
  billetera: "Billetera virtual",
  efectivo: "Efectivo",
  credito: "Crédito",
  debito: "Débito",
  cuenta: "Cuenta bancaria"
};

const coloresMedio = {
  verde: "#1f3d2f",
  negro: "#171713",
  naranja: "#4b5563",
  azul: "#285a7b"
};

const nombresCategoriasTarea = {
  personal: "Personal",
  trabajo: "Trabajo",
  salud: "Salud",
  estudio: "Estudio",
  hogar: "Hogar",
  otro: "Otra"
};

const nombresGruposMusculares = {
  pecho: "Pecho",
  espalda: "Espalda",
  piernas: "Piernas",
  hombros: "Hombros",
  biceps: "Bíceps",
  triceps: "Tríceps",
  core: "Core",
  cardio: "Cardio",
  cuerpo_completo: "Cuerpo completo",
  otro: "Otro"
};

const nombresTiposComida = {
  desayuno: "Desayuno",
  media_manana: "Media mañana",
  almuerzo: "Almuerzo",
  merienda: "Merienda",
  cena: "Cena",
  snack: "Snack"
};

const temasDisponibles = [
  "claro",
  "oscuro",
  "minimalista",
  "personalizado"
];

const coloresNavegadorPorTema = {
  claro: "#f6f3ed",
  oscuro: "#0f141a",
  minimalista: "#f6f6f4",
  personalizado: coloresPersonalizadosPredeterminados.fondo
};

/* =========================================================
   UTILIDADES GENERALES
   ========================================================= */

function obtenerClaveTemaUsuario() {
  return estado.usuarioId
    ? `tema-organizador-${estado.usuarioId}`
    : "tema-organizador";
}

function normalizarColorHex(color, colorAlternativo) {
  return /^#[0-9a-f]{6}$/i.test(color ?? "")
    ? color.toLowerCase()
    : colorAlternativo;
}

function convertirHexARgb(color) {
  const colorLimpio = color.replace("#", "");

  return {
    rojo: Number.parseInt(colorLimpio.slice(0, 2), 16),
    verde: Number.parseInt(colorLimpio.slice(2, 4), 16),
    azul: Number.parseInt(colorLimpio.slice(4, 6), 16)
  };
}

function convertirRgbAHex({ rojo, verde, azul }) {
  return (
    "#" +
    [rojo, verde, azul]
      .map((canal) => {
        return Math.round(canal)
          .toString(16)
          .padStart(2, "0");
      })
      .join("")
  );
}

function mezclarColores(colorBase, colorMezcla, proporcion) {
  const base = convertirHexARgb(colorBase);
  const mezcla = convertirHexARgb(colorMezcla);
  const proporcionSegura = Math.min(
    1,
    Math.max(0, proporcion)
  );

  return convertirRgbAHex({
    rojo:
      base.rojo +
      (mezcla.rojo - base.rojo) * proporcionSegura,
    verde:
      base.verde +
      (mezcla.verde - base.verde) * proporcionSegura,
    azul:
      base.azul +
      (mezcla.azul - base.azul) * proporcionSegura
  });
}

function calcularLuminancia(color) {
  const { rojo, verde, azul } = convertirHexARgb(color);

  const canales = [rojo, verde, azul].map((canal) => {
    const valor = canal / 255;

    return valor <= 0.04045
      ? valor / 12.92
      : ((valor + 0.055) / 1.055) ** 2.4;
  });

  return (
    canales[0] * 0.2126 +
    canales[1] * 0.7152 +
    canales[2] * 0.0722
  );
}

function calcularContraste(colorA, colorB) {
  const luminanciaA = calcularLuminancia(colorA);
  const luminanciaB = calcularLuminancia(colorB);
  const mayor = Math.max(luminanciaA, luminanciaB);
  const menor = Math.min(luminanciaA, luminanciaB);

  return (mayor + 0.05) / (menor + 0.05);
}

function elegirTextoDeContraste(colorFondo) {
  const contrasteClaro = calcularContraste(
    colorFondo,
    "#ffffff"
  );
  const contrasteOscuro = calcularContraste(
    colorFondo,
    "#111827"
  );

  return contrasteClaro >= contrasteOscuro
    ? "#ffffff"
    : "#111827";
}

function asegurarContraste(
  color,
  colorFondo,
  contrasteMinimo = 4.5
) {
  if (calcularContraste(color, colorFondo) >= contrasteMinimo) {
    return color;
  }

  const destino =
    calcularLuminancia(colorFondo) > 0.45
      ? "#111827"
      : "#ffffff";

  for (let paso = 1; paso <= 10; paso += 1) {
    const candidato = mezclarColores(
      color,
      destino,
      paso / 10
    );

    if (
      calcularContraste(candidato, colorFondo) >=
      contrasteMinimo
    ) {
      return candidato;
    }
  }

  return destino;
}

function normalizarPreferenciasColores(preferencias = {}) {
  return {
    principal: normalizarColorHex(
      preferencias.principal,
      coloresPersonalizadosPredeterminados.principal
    ),
    secundario: normalizarColorHex(
      preferencias.secundario,
      coloresPersonalizadosPredeterminados.secundario
    ),
    botones: normalizarColorHex(
      preferencias.botones,
      coloresPersonalizadosPredeterminados.botones
    ),
    fondo: normalizarColorHex(
      preferencias.fondo,
      coloresPersonalizadosPredeterminados.fondo
    )
  };
}

function crearVariablesTemaPersonalizado(preferencias) {
  const colores =
    normalizarPreferenciasColores(preferencias);
  const principalSuave = mezclarColores(
    colores.principal,
    "#ffffff",
    0.82
  );
  const secundarioClaro = mezclarColores(
    colores.secundario,
    "#ffffff",
    0.82
  );
  const secundarioOscuro = asegurarContraste(
    colores.secundario,
    "#ffffff"
  );
  const textoPrincipal = elegirTextoDeContraste(
    colores.principal
  );
  const textoSecundario = elegirTextoDeContraste(
    secundarioOscuro
  );
  const detallePrincipal =
    textoPrincipal === "#ffffff"
      ? mezclarColores(
          colores.principal,
          "#ffffff",
          0.68
        )
      : mezclarColores(
          colores.principal,
          "#111827",
          0.42
        );

  return {
    "--fondo": colores.fondo,
    "--tarjeta": "#ffffff",
    "--superficie-suave": mezclarColores(
      colores.fondo,
      "#ffffff",
      0.48
    ),
    "--campo": "#ffffff",
    "--texto": "#1b2630",
    "--texto-suave": "#687680",
    "--texto-inverso": textoPrincipal,
    "--borde": mezclarColores(
      colores.fondo,
      "#64748b",
      0.22
    ),
    "--verde": colores.principal,
    "--verde-claro": principalSuave,
    "--verde-lima": asegurarContraste(
      detallePrincipal,
      colores.principal
    ),
    "--principal-texto": asegurarContraste(
      colores.principal,
      principalSuave
    ),
    "--principal-suave": principalSuave,
    "--principal-fuerte": asegurarContraste(
      colores.principal,
      "#ffffff"
    ),
    "--naranja": colores.botones,
    "--naranja-claro": mezclarColores(
      colores.botones,
      "#ffffff",
      0.84
    ),
    "--acento-texto": asegurarContraste(
      colores.botones,
      "#ffffff"
    ),
    "--texto-boton-acento": elegirTextoDeContraste(
      colores.botones
    ),
    "--amarillo": colores.secundario,
    "--secundario": colores.secundario,
    "--secundario-oscuro": secundarioOscuro,
    "--secundario-claro": secundarioClaro,
    "--secundario-medio": colores.secundario,
    "--secundario-texto-suave": textoSecundario,
    "--texto-secundario-inverso": textoSecundario
  };
}

function aplicarVariablesPersonalizadas(preferencias) {
  const variables =
    crearVariablesTemaPersonalizado(preferencias);

  Object.entries(variables).forEach(([propiedad, valor]) => {
    document.documentElement.style.setProperty(
      propiedad,
      valor
    );
  });
}

function limpiarVariablesPersonalizadas() {
  const variables = crearVariablesTemaPersonalizado(
    coloresPersonalizadosPredeterminados
  );

  Object.keys(variables).forEach((propiedad) => {
    document.documentElement.style.removeProperty(propiedad);
  });
}

function aplicarTema(tema, guardarPreferencia = true) {
  const temaValido = temasDisponibles.includes(tema)
    ? tema
    : "claro";

  if (temaValido === "personalizado") {
    aplicarVariablesPersonalizadas(
      estado.preferenciasColores
    );
  } else {
    limpiarVariablesPersonalizadas();
  }

  document.body.dataset.tema = temaValido;
  document.documentElement.style.colorScheme =
    temaValido === "oscuro" ? "dark" : "light";
  elementos.apariencia.selector.value = temaValido;
  elementos.apariencia.metaColor.content =
    temaValido === "personalizado"
      ? estado.preferenciasColores.fondo
      : coloresNavegadorPorTema[temaValido];

  if (!guardarPreferencia) {
    return;
  }

  try {
    localStorage.setItem("tema-organizador", temaValido);
    localStorage.setItem(
      obtenerClaveTemaUsuario(),
      temaValido
    );
  } catch (error) {
    console.warn("No se pudo guardar el tema.", error);
  }
}

function cargarTemaPreferido() {
  let temaGuardado = estado.temaServidor ?? "claro";

  if (!estado.temaServidor) {
    try {
      temaGuardado =
        localStorage.getItem(obtenerClaveTemaUsuario()) ??
        localStorage.getItem("tema-organizador") ??
        "claro";
    } catch (error) {
      console.warn("No se pudo leer el tema guardado.", error);
    }
  }

  aplicarTema(temaGuardado, false);
}

function obtenerPreferenciasDesdeFormulario() {
  const { personalizacion } = elementos;

  return normalizarPreferenciasColores({
    principal: personalizacion.colorPrincipal.value,
    secundario: personalizacion.colorSecundario.value,
    botones: personalizacion.colorBotones.value,
    fondo: personalizacion.colorFondo.value
  });
}

function mostrarMensajePersonalizacion(
  mensaje,
  tipo = ""
) {
  const { mensaje: elementoMensaje } =
    elementos.personalizacion;

  elementoMensaje.textContent = mensaje;
  elementoMensaje.classList.toggle("exito", tipo === "exito");
  elementoMensaje.classList.toggle("error", tipo === "error");
}

function actualizarVistaPreviaPersonalizacion() {
  const { personalizacion } = elementos;
  const colores = obtenerPreferenciasDesdeFormulario();
  const variables = crearVariablesTemaPersonalizado(colores);

  personalizacion.valorPrincipal.value =
    colores.principal.toUpperCase();
  personalizacion.valorSecundario.value =
    colores.secundario.toUpperCase();
  personalizacion.valorBotones.value =
    colores.botones.toUpperCase();
  personalizacion.valorFondo.value =
    colores.fondo.toUpperCase();

  personalizacion.vistaPrevia.style.setProperty(
    "--preview-principal",
    colores.principal
  );
  personalizacion.vistaPrevia.style.setProperty(
    "--preview-principal-claro",
    variables["--verde-claro"]
  );
  personalizacion.vistaPrevia.style.setProperty(
    "--preview-secundario",
    colores.secundario
  );
  personalizacion.vistaPrevia.style.setProperty(
    "--preview-botones",
    colores.botones
  );
  personalizacion.vistaPrevia.style.setProperty(
    "--preview-fondo",
    colores.fondo
  );
  personalizacion.vistaPrevia.style.setProperty(
    "--preview-texto-principal",
    variables["--texto-inverso"]
  );
  personalizacion.vistaPrevia.style.setProperty(
    "--preview-texto-boton",
    variables["--texto-boton-acento"]
  );
}

function sincronizarFormularioPersonalizacion(preferencias) {
  const colores =
    normalizarPreferenciasColores(preferencias);
  const { personalizacion } = elementos;

  personalizacion.colorPrincipal.value = colores.principal;
  personalizacion.colorSecundario.value = colores.secundario;
  personalizacion.colorBotones.value = colores.botones;
  personalizacion.colorFondo.value = colores.fondo;
  actualizarVistaPreviaPersonalizacion();
}

async function guardarPreferenciasApariencia(
  preferencias,
  temaActivo
) {
  if (!estado.usuarioId) {
    throw new Error("Necesitás iniciar sesión para guardar.");
  }

  const colores =
    normalizarPreferenciasColores(preferencias);
  const temaValido = temasDisponibles.includes(temaActivo)
    ? temaActivo
    : "claro";

  const { error } = await supabaseClient
    .from("preferencias_apariencia")
    .upsert(
      {
        user_id: estado.usuarioId,
        tema_activo: temaValido,
        color_principal: colores.principal,
        color_secundario: colores.secundario,
        color_botones: colores.botones,
        color_fondo: colores.fondo,
        actualizado_en: new Date().toISOString()
      },
      { onConflict: "user_id" }
    );

  if (error) {
    throw error;
  }
}

async function cargarPreferenciasPersonalizacion() {
  estado.preferenciasColores = {
    ...coloresPersonalizadosPredeterminados
  };
  estado.temaServidor = null;

  const { data, error } = await supabaseClient
    .from("preferencias_apariencia")
    .select(
      "tema_activo, color_principal, color_secundario, " +
        "color_botones, color_fondo"
    )
    .eq("user_id", estado.usuarioId)
    .maybeSingle();

  if (error) {
    console.error(error);
    sincronizarFormularioPersonalizacion(
      estado.preferenciasColores
    );
    cargarTemaPreferido();
    mostrarMensajePersonalizacion(
      "No se pudieron cargar tus colores. Revisá la configuración de Supabase.",
      "error"
    );
    return;
  }

  if (data) {
    estado.preferenciasColores =
      normalizarPreferenciasColores({
        principal: data.color_principal,
        secundario: data.color_secundario,
        botones: data.color_botones,
        fondo: data.color_fondo
      });

    estado.temaServidor = temasDisponibles.includes(
      data.tema_activo
    )
      ? data.tema_activo
      : "claro";
  }

  sincronizarFormularioPersonalizacion(
    estado.preferenciasColores
  );
  cargarTemaPreferido();
  mostrarMensajePersonalizacion("");
}

async function guardarPersonalizacion(evento) {
  evento.preventDefault();

  const { personalizacion } = elementos;
  const colores = obtenerPreferenciasDesdeFormulario();

  if (calcularLuminancia(colores.fondo) < 0.55) {
    mostrarMensajePersonalizacion(
      "Elegí un fondo más claro para que todos los textos sigan siendo legibles.",
      "error"
    );
    return;
  }

  personalizacion.botonGuardar.disabled = true;
  personalizacion.botonGuardar.textContent = "Guardando...";
  mostrarMensajePersonalizacion("");

  try {
    await guardarPreferenciasApariencia(
      colores,
      "personalizado"
    );

    estado.preferenciasColores = colores;
    estado.temaServidor = "personalizado";
    aplicarTema("personalizado");
    sincronizarFormularioPersonalizacion(colores);
    mostrarMensajePersonalizacion(
      "Tus colores quedaron guardados en tu cuenta.",
      "exito"
    );
  } catch (error) {
    console.error(error);
    mostrarMensajePersonalizacion(
      "No se pudieron guardar los colores.",
      "error"
    );
  } finally {
    personalizacion.botonGuardar.disabled = false;
    personalizacion.botonGuardar.textContent =
      "Guardar y aplicar";
  }
}

function descartarCambiosPersonalizacion() {
  sincronizarFormularioPersonalizacion(
    estado.preferenciasColores
  );
  mostrarMensajePersonalizacion("Cambios descartados.");
}

async function restaurarColoresPredeterminados() {
  const confirmacion = window.confirm(
    "¿Querés restaurar la paleta original de tu cuenta?"
  );

  if (!confirmacion) {
    return;
  }

  elementos.personalizacion.botonRestaurar.disabled = true;
  mostrarMensajePersonalizacion("");

  try {
    const colores = {
      ...coloresPersonalizadosPredeterminados
    };

    await guardarPreferenciasApariencia(colores, "claro");

    estado.preferenciasColores = colores;
    estado.temaServidor = "claro";
    sincronizarFormularioPersonalizacion(colores);
    aplicarTema("claro");
    mostrarMensajePersonalizacion(
      "Restauramos la paleta original.",
      "exito"
    );
  } catch (error) {
    console.error(error);
    mostrarMensajePersonalizacion(
      "No se pudieron restaurar los colores.",
      "error"
    );
  } finally {
    elementos.personalizacion.botonRestaurar.disabled = false;
  }
}

async function guardarTemaActivo(tema) {
  if (!estado.usuarioId) {
    return;
  }

  try {
    await guardarPreferenciasApariencia(
      estado.preferenciasColores,
      tema
    );
    estado.temaServidor = tema;
  } catch (error) {
    console.error(
      "No se pudo guardar el tema en la cuenta.",
      error
    );
  }
}

function convertirMoneda(numero) {
  return new Intl.NumberFormat("es-AR", {
    style: "currency",
    currency: "ARS",
    minimumFractionDigits: 0,
    maximumFractionDigits: 2
  }).format(numero);
}

function convertirFecha(fecha) {
  const [anio, mes, dia] = fecha.split("-").map(Number);
  const fechaLocal = new Date(anio, mes - 1, dia);

  return new Intl.DateTimeFormat("es-AR", {
    day: "2-digit",
    month: "short",
    year: "numeric"
  }).format(fechaLocal);
}

function convertirFechaLarga(fecha) {
  const [anio, mes, dia] = fecha.split("-").map(Number);
  const fechaLocal = new Date(anio, mes - 1, dia);
  const texto = new Intl.DateTimeFormat("es-AR", {
    weekday: "long",
    day: "numeric",
    month: "long"
  }).format(fechaLocal);

  return texto.charAt(0).toUpperCase() + texto.slice(1);
}

function convertirHora(hora) {
  return hora ? hora.slice(0, 5) : "Sin horario";
}

function obtenerFechaActual() {
  const fecha = new Date();
  const anio = fecha.getFullYear();
  const mes = String(fecha.getMonth() + 1).padStart(2, "0");
  const dia = String(fecha.getDate()).padStart(2, "0");

  return `${anio}-${mes}-${dia}`;
}

function convertirNombreMes(valorMes) {
  const [anio, mes] = valorMes.split("-").map(Number);
  const fecha = new Date(anio, mes - 1, 1);

  const nombre = new Intl.DateTimeFormat("es-AR", {
    month: "long",
    year: "numeric"
  }).format(fecha);

  return nombre.charAt(0).toUpperCase() + nombre.slice(1);
}

function colorEsOscuro(color) {
  const colorNormalizado = normalizarColorMedio(color);
  const rojo = parseInt(colorNormalizado.slice(1, 3), 16);
  const verde = parseInt(colorNormalizado.slice(3, 5), 16);
  const azul = parseInt(colorNormalizado.slice(5, 7), 16);
  const luminosidad =
    (rojo * 299 + verde * 587 + azul * 114) / 1000;

  return luminosidad < 135;
}

function normalizarColorMedio(color) {
  if (!color) {
    return coloresMedio.verde;
  }

  return coloresMedio[color] ?? color;
}

function esTipoTarjeta(tipo) {
  return (
    tipo === "tarjeta_credito" ||
    tipo === "tarjeta_debito" ||
    tipo === "credito" ||
    tipo === "debito"
  );
}

function permiteComprarEnCuotas(tipo) {
  return (
    tipo === "tarjeta_credito" ||
    tipo === "credito"
  );
}

function obtenerNombreVisibleMedio(medio) {
  if (!medio) {
    return "Sin medio de pago";
  }

  if (medio.ultimos4) {
    return `${medio.nombre} •••• ${medio.ultimos4}`;
  }

  return medio.nombre;
}

/* =========================================================
   NAVEGACIÓN Y MENÚ LATERAL
   ========================================================= */

function esCelular() {
  return window.innerWidth <= 750;
}

function alternarMenu() {
  if (esCelular()) {
    document.body.classList.toggle("menu-abierto");
  } else {
    document.body.classList.toggle("menu-cerrado");
  }
}

function cerrarMenu() {
  if (esCelular()) {
    document.body.classList.remove("menu-abierto");
  } else {
    document.body.classList.add("menu-cerrado");
  }
}

function cambiarVista(enlace) {
  const vistaSeleccionada = enlace.dataset.vista;
  const configuracionVista = nombresVistas[vistaSeleccionada];

  elementos.navegacion.enlaces.forEach((item) => {
    item.classList.remove("activo");
  });

  elementos.navegacion.vistas.forEach((vista) => {
    vista.classList.remove("activa");
  });

  enlace.classList.add("activo");

  document
    .querySelector(`#${vistaSeleccionada}`)
    .classList.add("activa");

  elementos.navegacion.titulo.textContent =
    configuracionVista.titulo;

  elementos.navegacion.subtitulo.textContent =
    configuracionVista.subtitulo;

  if (esCelular()) {
    cerrarMenu();
  }
}

/* =========================================================
   AUTENTICACIÓN
   ========================================================= */

function mostrarMensajeAuth(mensaje, esExito = false) {
  const { mensaje: elementoMensaje } =
    elementos.autenticacion;

  elementoMensaje.textContent = mensaje;
  elementoMensaje.classList.toggle("exito", esExito);
}

function cambiarModoAuth(nuevoModo) {
  estado.modoAuth = nuevoModo;

  elementos.autenticacion.pestanas.forEach((pestana) => {
    pestana.classList.toggle(
      "activa",
      pestana.dataset.modo === nuevoModo
    );
  });

  const esRegistro = nuevoModo === "registrar";

  elementos.autenticacion.campoNombre.classList.toggle(
    "oculto",
    !esRegistro
  );

  elementos.autenticacion.nombre.required = esRegistro;
  elementos.autenticacion.titulo.textContent = esRegistro
    ? "Crear una cuenta"
    : "Iniciar sesión";

  elementos.autenticacion.boton.textContent = esRegistro
    ? "Registrarme"
    : "Iniciar sesión";

  elementos.autenticacion.password.autocomplete = esRegistro
    ? "new-password"
    : "current-password";

  mostrarMensajeAuth("");
}

function mostrarAplicacion(usuario) {
  elementos.autenticacion.pantalla.classList.add("oculto");

  elementos.autenticacion.elementosApp.forEach((elemento) => {
    elemento.classList.remove("oculto");
  });

  elementos.autenticacion.usuarioEmail.textContent =
    usuario.email;
}

function mostrarPantallaAuth() {
  elementos.autenticacion.pantalla.classList.remove("oculto");

  elementos.autenticacion.elementosApp.forEach((elemento) => {
    elemento.classList.add("oculto");
  });

  elementos.autenticacion.usuarioEmail.textContent = "";
}

async function enviarFormularioAuth(evento) {
  evento.preventDefault();

  const { autenticacion } = elementos;

  autenticacion.boton.disabled = true;
  mostrarMensajeAuth("");

  const email = autenticacion.email.value.trim();
  const password = autenticacion.password.value;

  try {
    if (estado.modoAuth === "registrar") {
      const { data, error } =
        await supabaseClient.auth.signUp({
          email,
          password,
          options: {
            data: {
              nombre: autenticacion.nombre.value.trim()
            },
            emailRedirectTo: window.location.origin
          }
        });

      if (error) {
        throw error;
      }

      if (!data.session) {
        mostrarMensajeAuth(
          "Cuenta creada. Revisá tu correo para confirmar el registro.",
          true
        );
      }
    } else {
      const { error } =
        await supabaseClient.auth.signInWithPassword({
          email,
          password
        });

      if (error) {
        throw error;
      }
    }
  } catch (error) {
    mostrarMensajeAuth(error.message);
  } finally {
    autenticacion.boton.disabled = false;
  }
}

async function cerrarSesion() {
  const { error } = await supabaseClient.auth.signOut({
    scope: "local"
  });

  if (error) {
    console.error(error);
    window.alert("No se pudo cerrar la sesión.");
  }
}

async function aplicarSesion(sesion) {
  const usuario = sesion?.user ?? null;
  const nuevoUsuarioId = usuario?.id ?? null;

  if (estado.usuarioId === nuevoUsuarioId) {
    return;
  }

  estado.usuarioId = nuevoUsuarioId;

  if (usuario) {
    mostrarAplicacion(usuario);
    await cargarPreferenciasPersonalizacion();
    await cargarDatosUsuario();
  } else {
    limpiarDatosUsuario();
    cargarTemaPreferido();
    mostrarPantallaAuth();
  }
}

/* =========================================================
   FILTROS FINANCIEROS
   ========================================================= */

function actualizarOpcionesMes() {
  const { mes: filtroMes } = elementos.filtros;
  const seleccionAnterior = filtroMes.value;

  const mesesDisponibles = [
    ...new Set(
      estado.movimientos.map((movimiento) => {
        return movimiento.fecha.slice(0, 7);
      })
    )
  ].sort().reverse();

  filtroMes.innerHTML = "";

  const opcionTodos = document.createElement("option");
  opcionTodos.value = "todos";
  opcionTodos.textContent = "Todos los meses";
  filtroMes.append(opcionTodos);

  mesesDisponibles.forEach((mes) => {
    const opcion = document.createElement("option");
    opcion.value = mes;
    opcion.textContent = convertirNombreMes(mes);
    filtroMes.append(opcion);
  });

  if (!estado.filtroMesInicializado) {
    const mesActual = obtenerFechaActual().slice(0, 7);

    filtroMes.value = mesesDisponibles.includes(mesActual)
      ? mesActual
      : "todos";

    estado.filtroMesInicializado = true;
    return;
  }

  filtroMes.value = mesesDisponibles.includes(
    seleccionAnterior
  )
    ? seleccionAnterior
    : "todos";
}

function obtenerMovimientosFiltrados() {
  const { filtros } = elementos;

  return estado.movimientos.filter((movimiento) => {
    const coincideMes =
      filtros.mes.value === "todos" ||
      movimiento.fecha.startsWith(filtros.mes.value);

    const coincideTipo =
      filtros.tipo.value === "todos" ||
      movimiento.tipo === filtros.tipo.value;

    const coincideCategoria =
      filtros.categoria.value === "todas" ||
      movimiento.categoria === filtros.categoria.value;

    const coincideMedio =
      filtros.medio.value === "todos" ||
      movimiento.medio_pago_id === filtros.medio.value;

    return (
      coincideMes &&
      coincideTipo &&
      coincideCategoria &&
      coincideMedio
    );
  });
}

function limpiarFiltros() {
  elementos.filtros.mes.value = "todos";
  elementos.filtros.tipo.value = "todos";
  elementos.filtros.categoria.value = "todas";
  elementos.filtros.medio.value = "todos";

  actualizarFinanzas();
}

function reiniciarFiltros() {
  estado.filtroMesInicializado = false;

  elementos.filtros.mes.innerHTML =
    '<option value="todos">Todos los meses</option>';

  elementos.filtros.tipo.value = "todos";
  elementos.filtros.categoria.value = "todas";
  elementos.filtros.medio.value = "todos";
}

/* =========================================================
   SELECTORES DE MEDIOS DE PAGO
   ========================================================= */

function actualizarSelectoresMediosPago() {
  const selectorMovimiento = elementos.movimientos.medioPago;
  const selectorFiltro = elementos.filtros.medio;

  const movimientoSeleccionado = selectorMovimiento.value;
  const filtroSeleccionado = selectorFiltro.value;

  selectorMovimiento.innerHTML = "";
  selectorFiltro.innerHTML = "";

  const opcionMovimiento = document.createElement("option");
  opcionMovimiento.value = "";
  opcionMovimiento.textContent = "Sin especificar";
  selectorMovimiento.append(opcionMovimiento);

  const opcionFiltro = document.createElement("option");
  opcionFiltro.value = "todos";
  opcionFiltro.textContent = "Todos los medios";
  selectorFiltro.append(opcionFiltro);

  estado.mediosPago.forEach((medio) => {
    const nombreVisible = obtenerNombreVisibleMedio(medio);

    const opcionFormulario = document.createElement("option");
    opcionFormulario.value = medio.id;
    opcionFormulario.textContent = nombreVisible;
    selectorMovimiento.append(opcionFormulario);

    const opcionFiltroMedio = document.createElement("option");
    opcionFiltroMedio.value = medio.id;
    opcionFiltroMedio.textContent = nombreVisible;
    selectorFiltro.append(opcionFiltroMedio);
  });

  const conservaMovimiento = estado.mediosPago.some((medio) => {
    return medio.id === movimientoSeleccionado;
  });

  const conservaFiltro = estado.mediosPago.some((medio) => {
    return medio.id === filtroSeleccionado;
  });

  selectorMovimiento.value = conservaMovimiento
    ? movimientoSeleccionado
    : "";

  selectorFiltro.value = conservaFiltro
    ? filtroSeleccionado
    : "todos";

  actualizarDisponibilidadCuotas();
}

/* =========================================================
   MOVIMIENTOS FINANCIEROS
   ========================================================= */

function obtenerNombreMedioMovimiento(movimiento) {
  return obtenerNombreVisibleMedio(movimiento.medios_pago);
}

function obtenerMedioPagoSeleccionado() {
  return estado.mediosPago.find((medio) => {
    return medio.id === elementos.movimientos.medioPago.value;
  });
}

function sumarMesesAFecha(fechaInicial, cantidadMeses) {
  const [anio, mes, dia] = fechaInicial.split("-").map(Number);
  const primerDiaMesDestino = new Date(
    anio,
    mes - 1 + cantidadMeses,
    1
  );
  const ultimoDiaMesDestino = new Date(
    primerDiaMesDestino.getFullYear(),
    primerDiaMesDestino.getMonth() + 1,
    0
  ).getDate();
  const diaDestino = Math.min(dia, ultimoDiaMesDestino);
  const anioDestino = primerDiaMesDestino.getFullYear();
  const mesDestino = String(
    primerDiaMesDestino.getMonth() + 1
  ).padStart(2, "0");

  return (
    `${anioDestino}-${mesDestino}-` +
    String(diaDestino).padStart(2, "0")
  );
}

function dividirMontoEnCuotas(monto, cantidadCuotas) {
  const totalCentavos = Math.round(Number(monto) * 100);
  const cuotaBase = Math.floor(totalCentavos / cantidadCuotas);
  const ultimaCuota =
    totalCentavos - cuotaBase * (cantidadCuotas - 1);

  return [
    ...Array(cantidadCuotas - 1).fill(cuotaBase),
    ultimaCuota
  ].map((centavos) => {
    return centavos / 100;
  });
}

function actualizarResumenCuotas() {
  const { movimientos } = elementos;

  if (!movimientos.compraEnCuotas.checked) {
    movimientos.resumenCuotas.textContent =
      "Ingresá el monto total para calcular las cuotas.";
    return;
  }

  const monto = Number(movimientos.monto.value);
  const cantidad = Number(movimientos.cantidadCuotas.value);

  if (monto <= 0 || cantidad < 2) {
    movimientos.resumenCuotas.textContent =
      "Ingresá el monto total y la cantidad de cuotas.";
    return;
  }

  const importes = dividirMontoEnCuotas(monto, cantidad);
  const cuotaBase = importes[0];
  const ultimaCuota = importes.at(-1);

  movimientos.resumenCuotas.textContent =
    cuotaBase === ultimaCuota
      ? `${cantidad} cuotas de ${convertirMoneda(cuotaBase)}`
      : `${cantidad - 1} cuotas de ` +
        `${convertirMoneda(cuotaBase)} y una de ` +
        convertirMoneda(ultimaCuota);
}

function actualizarDisponibilidadCuotas() {
  const { movimientos } = elementos;
  const medioSeleccionado = obtenerMedioPagoSeleccionado();
  const esGasto = movimientos.tipo.value === "gasto";
  const permiteCuotas = permiteComprarEnCuotas(
    medioSeleccionado?.tipo
  );
  const estaEditando = estado.movimientoEditandoId !== null;
  const puedeCrearPlan =
    esGasto && permiteCuotas && !estaEditando;

  movimientos.compraEnCuotas.disabled = !puedeCrearPlan;

  if (!puedeCrearPlan) {
    movimientos.compraEnCuotas.checked = false;
  }

  movimientos.camposCuotas.classList.toggle(
    "oculto",
    !movimientos.compraEnCuotas.checked
  );
  movimientos.cantidadCuotas.required =
    movimientos.compraEnCuotas.checked;
  movimientos.etiquetaMonto.textContent =
    movimientos.compraEnCuotas.checked
      ? "Monto total de la compra"
      : "Monto";

  if (estaEditando) {
    const movimientoEditando = estado.movimientos.find(
      (movimiento) => {
        return movimiento.id === estado.movimientoEditandoId;
      }
    );

    movimientos.ayudaCuotas.textContent =
      movimientoEditando?.plan_cuotas_id
        ? `Estás editando la cuota ` +
          `${movimientoEditando.cuota_numero}/` +
          `${movimientoEditando.cuotas_total}.`
        : "Las cuotas solo se configuran al crear una compra.";
  } else if (!esGasto) {
    movimientos.ayudaCuotas.textContent =
      "Las cuotas están disponibles únicamente para gastos.";
  } else if (!medioSeleccionado) {
    movimientos.ayudaCuotas.textContent =
      "Seleccioná una tarjeta de crédito para habilitar esta opción.";
  } else if (!permiteCuotas) {
    movimientos.ayudaCuotas.textContent =
      "Las cuotas solo están disponibles con tarjeta de crédito.";
  } else {
    movimientos.ayudaCuotas.textContent =
      "La fecha elegida será la fecha de la primera cuota.";
  }

  actualizarResumenCuotas();
}

function crearMovimientosEnCuotas(datosMovimiento) {
  const { movimientos } = elementos;
  const cantidad = Number(movimientos.cantidadCuotas.value);
  const montoTotal = Number(datosMovimiento.monto);

  if (
    !Number.isInteger(cantidad) ||
    cantidad < 2 ||
    cantidad > 60
  ) {
    throw new Error(
      "La cantidad de cuotas debe estar entre 2 y 60."
    );
  }

  if (Math.round(montoTotal * 100) < cantidad) {
    throw new Error(
      "El monto total es demasiado bajo para esa cantidad de cuotas."
    );
  }

  const importes = dividirMontoEnCuotas(
    montoTotal,
    cantidad
  );
  const planCuotasId = crypto.randomUUID();

  return importes.map((importe, indice) => {
    return {
      ...datosMovimiento,
      monto: importe,
      fecha: sumarMesesAFecha(datosMovimiento.fecha, indice),
      plan_cuotas_id: planCuotasId,
      cuota_numero: indice + 1,
      cuotas_total: cantidad,
      monto_total_compra: montoTotal
    };
  });
}

function restablecerFormularioMovimiento() {
  const { movimientos } = elementos;

  estado.movimientoEditandoId = null;
  movimientos.formulario.reset();
  movimientos.fecha.value = obtenerFechaActual();
  movimientos.tituloFormulario.textContent = "Agregar movimiento";
  movimientos.botonGuardar.textContent = "Guardar movimiento";
  movimientos.botonCancelar.classList.add("oculto");
  actualizarDisponibilidadCuotas();
}

function enfocarFormularioMovimiento() {
  elementos.movimientos.formulario.scrollIntoView({
    behavior: "smooth",
    block: "center"
  });

  elementos.movimientos.descripcion.focus({
    preventScroll: true
  });
}

function iniciarNuevoMovimiento() {
  restablecerFormularioMovimiento();
  enfocarFormularioMovimiento();
}

function editarMovimiento(movimiento) {
  const { movimientos } = elementos;

  estado.movimientoEditandoId = movimiento.id;
  movimientos.descripcion.value = movimiento.descripcion;
  movimientos.monto.value = movimiento.monto;
  movimientos.fecha.value = movimiento.fecha;
  movimientos.tipo.value = movimiento.tipo;
  movimientos.categoria.value = movimiento.categoria;
  movimientos.medioPago.value =
    movimiento.medio_pago_id ?? "";

  movimientos.tituloFormulario.textContent =
    "Editar movimiento";
  movimientos.botonGuardar.textContent = "Guardar cambios";
  movimientos.botonCancelar.classList.remove("oculto");
  actualizarDisponibilidadCuotas();

  enfocarFormularioMovimiento();
}

function crearElementoMovimiento(movimiento) {
  const contenedor = document.createElement("div");
  contenedor.classList.add("movimiento");

  const icono = document.createElement("span");
  icono.classList.add(
    "movimiento-icono",
    movimiento.tipo
  );
  icono.textContent =
    movimiento.tipo === "ingreso" ? "↑" : "↓";

  const informacion = document.createElement("div");
  informacion.classList.add("movimiento-informacion");

  const descripcion = document.createElement("strong");
  descripcion.textContent = movimiento.descripcion;

  const detalle = document.createElement("span");
  const partesDetalle = [
    convertirFecha(movimiento.fecha),
    movimiento.categoria,
    obtenerNombreMedioMovimiento(movimiento)
  ];

  if (movimiento.plan_cuotas_id) {
    partesDetalle.push(
      `Cuota ${movimiento.cuota_numero}/${movimiento.cuotas_total}`
    );
  }

  detalle.textContent = partesDetalle.join(" · ");

  informacion.append(descripcion, detalle);

  const monto = document.createElement("strong");
  monto.classList.add(
    "movimiento-monto",
    movimiento.tipo
  );

  const signo =
    movimiento.tipo === "ingreso" ? "+" : "-";

  monto.textContent =
    `${signo} ${convertirMoneda(Number(movimiento.monto))}`;

  const acciones = document.createElement("div");
  acciones.classList.add("movimiento-acciones");

  const botonEditar = document.createElement("button");
  botonEditar.classList.add("boton-editar");
  botonEditar.type = "button";
  botonEditar.textContent = "Editar";
  botonEditar.setAttribute(
    "aria-label",
    `Editar ${movimiento.descripcion}`
  );
  botonEditar.addEventListener("click", () => {
    editarMovimiento(movimiento);
  });

  const botonEliminar = document.createElement("button");
  botonEliminar.classList.add("boton-eliminar");
  botonEliminar.type = "button";
  botonEliminar.textContent = "×";
  botonEliminar.setAttribute(
    "aria-label",
    `Eliminar ${movimiento.descripcion}`
  );

  botonEliminar.addEventListener("click", () => {
    void eliminarMovimiento(movimiento);
  });

  acciones.append(botonEditar, botonEliminar);

  contenedor.append(
    icono,
    informacion,
    monto,
    acciones
  );

  return contenedor;
}

function actualizarFinanzas() {
  const { movimientos: elementosMovimiento } = elementos;
  const movimientosFiltrados =
    obtenerMovimientosFiltrados();

  const ingresos = movimientosFiltrados
    .filter((movimiento) => {
      return movimiento.tipo === "ingreso";
    })
    .reduce((total, movimiento) => {
      return total + Number(movimiento.monto);
    }, 0);

  const gastos = movimientosFiltrados
    .filter((movimiento) => {
      return movimiento.tipo === "gasto";
    })
    .reduce((total, movimiento) => {
      return total + Number(movimiento.monto);
    }, 0);

  const balance = ingresos - gastos;
  const fechaActual = obtenerFechaActual();
  const saldoDisponible = estado.movimientos
    .filter((movimiento) => {
      return movimiento.fecha <= fechaActual;
    })
    .reduce((total, movimiento) => {
      const montoMovimiento = Number(movimiento.monto);

      return movimiento.tipo === "ingreso"
        ? total + montoMovimiento
        : total - montoMovimiento;
    }, 0);

  elementosMovimiento.totalIngresos.textContent =
    convertirMoneda(ingresos);

  elementosMovimiento.totalGastos.textContent =
    convertirMoneda(gastos);

  elementosMovimiento.balance.textContent =
    convertirMoneda(balance);

  elementosMovimiento.saldoResumen.textContent =
    convertirMoneda(saldoDisponible);

  elementosMovimiento.balance.classList.toggle(
    "valor-negativo",
    balance < 0
  );
  elementosMovimiento.saldoResumen.classList.toggle(
    "valor-negativo",
    saldoDisponible < 0
  );

  elementosMovimiento.cantidad.textContent =
    movimientosFiltrados.length === estado.movimientos.length
      ? `${estado.movimientos.length} registros`
      : `${movimientosFiltrados.length} de ${estado.movimientos.length}`;

  elementosMovimiento.lista.innerHTML = "";

  if (movimientosFiltrados.length === 0) {
    const mensaje = document.createElement("p");
    mensaje.classList.add("sin-movimientos");
    mensaje.textContent =
      estado.movimientos.length === 0
        ? "Todavía no registraste movimientos."
        : "No hay movimientos que coincidan con los filtros.";

    elementosMovimiento.lista.append(mensaje);
    return;
  }

  movimientosFiltrados.forEach((movimiento) => {
    elementosMovimiento.lista.append(
      crearElementoMovimiento(movimiento)
    );
  });
}

async function cargarMovimientos() {
  const { lista } = elementos.movimientos;

  lista.innerHTML = "";

  const cargando = document.createElement("p");
  cargando.classList.add("sin-movimientos");
  cargando.textContent = "Cargando tus movimientos...";
  lista.append(cargando);

  const { data, error } = await supabaseClient
    .from("movimientos")
    .select(`
      id,
      descripcion,
      monto,
      tipo,
      categoria,
      fecha,
      medio_pago_id,
      plan_cuotas_id,
      cuota_numero,
      cuotas_total,
      monto_total_compra,
      creado_en,
      medios_pago (
        nombre,
        ultimos4
      )
    `)
    .order("fecha", { ascending: false })
    .order("creado_en", { ascending: false });

  if (error) {
    console.error(error);
    estado.movimientos = [];
    actualizarFinanzas();
    lista.innerHTML =
      '<p class="sin-movimientos">No se pudieron cargar los movimientos.</p>';
    return;
  }

  estado.movimientos = data ?? [];

  actualizarOpcionesMes();
  actualizarFinanzas();
  renderizarMediosPago();
}

async function guardarMovimiento(evento) {
  evento.preventDefault();

  const { movimientos: elementosMovimiento } = elementos;
  const { botonGuardar } = elementosMovimiento;
  const movimientoEditandoId = estado.movimientoEditandoId;
  const esCompraEnCuotas =
    !movimientoEditandoId &&
    elementosMovimiento.compraEnCuotas.checked;

  botonGuardar.disabled = true;

  const datosMovimiento = {
    descripcion: elementosMovimiento.descripcion.value.trim(),
    monto: Number(elementosMovimiento.monto.value),
    tipo: elementosMovimiento.tipo.value,
    categoria: elementosMovimiento.categoria.value,
    medio_pago_id:
      elementosMovimiento.medioPago.value || null,
    fecha: elementosMovimiento.fecha.value
  };

  try {
    let consulta = supabaseClient.from("movimientos");

    if (movimientoEditandoId) {
      consulta = consulta
        .update(datosMovimiento)
        .eq("id", movimientoEditandoId);
    } else if (esCompraEnCuotas) {
      const medioSeleccionado =
        obtenerMedioPagoSeleccionado();

      if (
        datosMovimiento.tipo !== "gasto" ||
        !permiteComprarEnCuotas(medioSeleccionado?.tipo)
      ) {
        throw new Error(
          "Seleccioná una tarjeta de crédito para registrar la compra en cuotas."
        );
      }

      consulta = consulta.insert(
        crearMovimientosEnCuotas(datosMovimiento)
      );
    } else {
      consulta = consulta.insert(datosMovimiento);
    }

    const { error } = await consulta;

    if (error) {
      throw error;
    }

    restablecerFormularioMovimiento();
    await cargarMovimientos();
    elementosMovimiento.descripcion.focus();
  } catch (error) {
    console.error(error);
    window.alert(
      movimientoEditandoId
        ? `No se pudo actualizar: ${error.message}`
        : `No se pudo guardar: ${error.message}`
    );
  } finally {
    botonGuardar.disabled = false;
  }
}

async function eliminarMovimiento(movimiento) {
  let eliminarPlanCompleto = false;

  if (movimiento.plan_cuotas_id) {
    eliminarPlanCompleto = window.confirm(
      `Esta es la cuota ${movimiento.cuota_numero}/` +
      `${movimiento.cuotas_total} de "${movimiento.descripcion}".\n\n` +
      "Aceptar: eliminar todas las cuotas, incluso las anteriores.\n" +
      "Cancelar: elegir si querés eliminar solamente esta cuota."
    );

    if (!eliminarPlanCompleto) {
      const eliminarSoloEsta = window.confirm(
        `¿Eliminar solamente la cuota ` +
        `${movimiento.cuota_numero}/${movimiento.cuotas_total}?`
      );

      if (!eliminarSoloEsta) {
        return;
      }
    }
  } else {
    const confirmacion = window.confirm(
      "¿Querés eliminar este movimiento?"
    );

    if (!confirmacion) {
      return;
    }
  }

  let consulta = supabaseClient
    .from("movimientos")
    .delete();

  consulta = eliminarPlanCompleto
    ? consulta.eq(
        "plan_cuotas_id",
        movimiento.plan_cuotas_id
      )
    : consulta.eq("id", movimiento.id);

  const { error } = await consulta;

  if (error) {
    console.error(error);
    window.alert("No se pudo eliminar el movimiento.");
    return;
  }

  const movimientoEnEdicion = estado.movimientos.find(
    (item) => {
      return item.id === estado.movimientoEditandoId;
    }
  );

  estado.movimientos = estado.movimientos.filter((item) => {
    return eliminarPlanCompleto
      ? item.plan_cuotas_id !== movimiento.plan_cuotas_id
      : item.id !== movimiento.id;
  });

  if (
    estado.movimientoEditandoId === movimiento.id ||
    (eliminarPlanCompleto &&
      movimientoEnEdicion?.plan_cuotas_id ===
        movimiento.plan_cuotas_id)
  ) {
    restablecerFormularioMovimiento();
  }

  actualizarOpcionesMes();
  actualizarFinanzas();
  renderizarMediosPago();
}

/* =========================================================
   MEDIOS DE PAGO
   ========================================================= */

function mostrarMensajeMedio(mensaje, esExito = false) {
  elementos.mediosPago.mensaje.textContent = mensaje;
  elementos.mediosPago.mensaje.classList.toggle(
    "exito",
    esExito
  );
}

function actualizarCampoUltimos4() {
  const correspondeATarjeta = esTipoTarjeta(
    elementos.mediosPago.tipo.value
  );

  elementos.mediosPago.ultimos4.disabled =
    !correspondeATarjeta;

  elementos.mediosPago.ultimos4.required =
    correspondeATarjeta;

  if (!correspondeATarjeta) {
    elementos.mediosPago.ultimos4.value = "";
    elementos.mediosPago.ultimos4.placeholder =
      "No necesario";
  } else {
    elementos.mediosPago.ultimos4.placeholder = "4821";
  }
}

function calcularGastoMensualMedio(medioId) {
  const mesActual = obtenerFechaActual().slice(0, 7);

  return estado.movimientos
    .filter((movimiento) => {
      return (
        movimiento.medio_pago_id === medioId &&
        movimiento.tipo === "gasto" &&
        movimiento.fecha.startsWith(mesActual)
      );
    })
    .reduce((total, movimiento) => {
      return total + Number(movimiento.monto);
    }, 0);
}

function crearTarjetaMedio(medio) {
  const tarjeta = document.createElement("article");
  const color = normalizarColorMedio(medio.color);

  tarjeta.classList.add("medio-pago-tarjeta");
  tarjeta.style.backgroundColor = color;
  tarjeta.classList.toggle(
    "oscura",
    colorEsOscuro(color)
  );

  const superior = document.createElement("div");
  superior.classList.add("medio-pago-superior");

  const nombre = document.createElement("strong");
  nombre.textContent = medio.nombre;

  const botonEliminar = document.createElement("button");
  botonEliminar.classList.add("boton-eliminar-medio");
  botonEliminar.type = "button";
  botonEliminar.textContent = "×";
  botonEliminar.setAttribute(
    "aria-label",
    `Eliminar ${medio.nombre}`
  );
  botonEliminar.addEventListener("click", () => {
    void eliminarMedioPago(medio);
  });

  superior.append(nombre, botonEliminar);

  const numero = document.createElement("div");
  numero.classList.add("medio-pago-numero");
  numero.textContent = medio.ultimos4
    ? `•••• ${medio.ultimos4}`
    : nombresTiposMedio[medio.tipo] ?? "Otro medio";

  const contenedorGasto = document.createElement("div");
  contenedorGasto.classList.add("medio-pago-gasto");

  const etiquetaGasto = document.createElement("span");
  etiquetaGasto.textContent = "Gastado este mes";

  const valorGasto = document.createElement("strong");
  valorGasto.textContent = convertirMoneda(
    calcularGastoMensualMedio(medio.id)
  );

  contenedorGasto.append(etiquetaGasto, valorGasto);

  const inferior = document.createElement("div");
  inferior.classList.add("medio-pago-inferior");

  const tipo = document.createElement("span");
  tipo.classList.add("medio-pago-tipo");
  tipo.textContent =
    nombresTiposMedio[medio.tipo] ?? "Otro medio";

  const icono = document.createElement("span");
  icono.classList.add("medio-pago-icono");
  icono.textContent = esTipoTarjeta(medio.tipo)
    ? "◈"
    : "●";

  inferior.append(tipo, icono);

  tarjeta.append(
    superior,
    numero,
    contenedorGasto,
    inferior
  );

  return tarjeta;
}

function renderizarMediosPago() {
  elementos.mediosPago.lista.innerHTML = "";
  actualizarSelectoresMediosPago();

  if (estado.mediosPago.length === 0) {
    const mensaje = document.createElement("p");
    mensaje.classList.add("sin-medios");
    mensaje.textContent =
      "Todavía no agregaste tarjetas o medios de pago.";

    elementos.mediosPago.lista.append(mensaje);
    return;
  }

  estado.mediosPago.forEach((medio) => {
    elementos.mediosPago.lista.append(
      crearTarjetaMedio(medio)
    );
  });
}

async function cargarMediosPago() {
  elementos.mediosPago.lista.innerHTML = "";

  const cargando = document.createElement("p");
  cargando.classList.add("cargando-medios");
  cargando.textContent = "Cargando tus medios de pago...";
  elementos.mediosPago.lista.append(cargando);

  const { data, error } = await supabaseClient
    .from("medios_pago")
    .select(
      "id, nombre, ultimos4, tipo, color, creado_en"
    )
    .order("creado_en", { ascending: true });

  if (error) {
    console.error(error);
    estado.mediosPago = [];
    elementos.mediosPago.lista.innerHTML =
      '<p class="sin-medios">No pudimos cargar los medios de pago.</p>';
    actualizarSelectoresMediosPago();
    return;
  }

  estado.mediosPago = data ?? [];
  renderizarMediosPago();
}

async function crearMedioPago(evento) {
  evento.preventDefault();

  const { mediosPago } = elementos;
  const botonGuardar = mediosPago.formulario.querySelector(
    ".boton-guardar-medio"
  );

  mostrarMensajeMedio("");
  botonGuardar.disabled = true;

  const datosMedio = {
    nombre: mediosPago.nombre.value.trim(),
    tipo: mediosPago.tipo.value,
    ultimos4: esTipoTarjeta(mediosPago.tipo.value)
      ? mediosPago.ultimos4.value
      : null,
    color: normalizarColorMedio(mediosPago.color.value)
  };

  try {
    const { data, error } = await supabaseClient
      .from("medios_pago")
      .insert(datosMedio)
      .select(
        "id, nombre, ultimos4, tipo, color, creado_en"
      );

    if (error) {
      throw error;
    }

    const nuevoMedio = data?.[0];

    if (nuevoMedio) {
      estado.mediosPago.push(nuevoMedio);
      renderizarMediosPago();
    } else {
      await cargarMediosPago();
    }

    mediosPago.formulario.reset();
    actualizarCampoUltimos4();

    mostrarMensajeMedio(
      "Medio de pago agregado correctamente.",
      true
    );
  } catch (error) {
    console.error(error);
    mostrarMensajeMedio(error.message);
  } finally {
    botonGuardar.disabled = false;
  }
}

async function eliminarMedioPago(medio) {
  const confirmacion = window.confirm(
    `¿Querés eliminar "${medio.nombre}"?`
  );

  if (!confirmacion) {
    return;
  }

  const { error } = await supabaseClient
    .from("medios_pago")
    .delete()
    .eq("id", medio.id);

  if (error) {
    console.error(error);
    window.alert("No se pudo eliminar el medio de pago.");
    return;
  }

  estado.mediosPago = estado.mediosPago.filter(
    (item) => item.id !== medio.id
  );

  estado.movimientos = estado.movimientos.map(
    (movimiento) => {
      if (movimiento.medio_pago_id !== medio.id) {
        return movimiento;
      }

      return {
        ...movimiento,
        medio_pago_id: null,
        medios_pago: null
      };
    }
  );

  actualizarFinanzas();
  renderizarMediosPago();
}

function alternarFormularioMedio() {
  const estaOculto =
    elementos.mediosPago.formulario.classList.toggle(
      "oculto"
    );

  elementos.mediosPago.botonNuevo.textContent = estaOculto
    ? "+ Agregar"
    : "Cancelar";

  mostrarMensajeMedio("");

  if (!estaOculto) {
    elementos.mediosPago.nombre.focus();
  }
}

/* =========================================================
   RUTINA DIARIA
   ========================================================= */

function obtenerTareasPorFecha(fecha) {
  return estado.tareas.filter((tarea) => {
    return tarea.fecha === fecha;
  });
}

function obtenerTareasFiltradas() {
  const { rutina } = elementos;

  return obtenerTareasPorFecha(
    rutina.fechaSeleccionada.value
  ).filter((tarea) => {
    const coincideEstado =
      rutina.filtroEstado.value === "todas" ||
      (rutina.filtroEstado.value === "completadas" &&
        tarea.completada) ||
      (rutina.filtroEstado.value === "pendientes" &&
        !tarea.completada);

    const coincideCategoria =
      rutina.filtroCategoria.value === "todas" ||
      tarea.categoria === rutina.filtroCategoria.value;

    return coincideEstado && coincideCategoria;
  });
}

function calcularProgresoTareas(tareas) {
  const completadas = tareas.filter((tarea) => {
    return tarea.completada;
  }).length;

  const porcentaje =
    tareas.length === 0
      ? 0
      : Math.round((completadas / tareas.length) * 100);

  return {
    total: tareas.length,
    completadas,
    pendientes: tareas.length - completadas,
    porcentaje
  };
}

function actualizarResumenRutina() {
  const { rutina } = elementos;
  const tareasHoy = obtenerTareasPorFecha(
    obtenerFechaActual()
  );
  const progreso = calcularProgresoTareas(tareasHoy);

  rutina.tareasResumen.textContent =
    `${progreso.completadas} / ${progreso.total}`;
  rutina.progresoResumen.style.width =
    `${progreso.porcentaje}%`;

  if (progreso.total === 0) {
    rutina.mensajeResumen.textContent =
      "Todavía no cargaste tareas para hoy.";
  } else if (progreso.pendientes === 0) {
    rutina.mensajeResumen.textContent =
      "Completaste todas las tareas de hoy.";
  } else {
    rutina.mensajeResumen.textContent =
      `Te ${progreso.pendientes === 1 ? "queda" : "quedan"} ` +
      `${progreso.pendientes} ` +
      `${progreso.pendientes === 1 ? "tarea" : "tareas"}.`;
  }
}

function actualizarIndicadoresRutina() {
  const { rutina } = elementos;
  const fecha = rutina.fechaSeleccionada.value;
  const tareasDelDia = obtenerTareasPorFecha(fecha);
  const progreso = calcularProgresoTareas(tareasDelDia);

  rutina.tituloDia.textContent = convertirFechaLarga(fecha);
  rutina.porcentaje.textContent = `${progreso.porcentaje}%`;
  rutina.barraProgreso.style.width =
    `${progreso.porcentaje}%`;
  rutina.completadas.textContent = progreso.completadas;
  rutina.pendientes.textContent = progreso.pendientes;

  rutina.textoCompletadas.textContent =
    progreso.completadas === 0
      ? "Ninguna tarea terminada"
      : `${progreso.completadas} ` +
        `${progreso.completadas === 1 ? "tarea lista" : "tareas listas"}`;

  rutina.textoPendientes.textContent =
    progreso.pendientes === 0
      ? "Tu día está libre"
      : `${progreso.pendientes} ` +
        `${progreso.pendientes === 1 ? "tarea pendiente" : "tareas pendientes"}`;
}

function crearElementoTarea(tarea) {
  const contenedor = document.createElement("article");
  contenedor.classList.add(
    "tarea-item",
    `prioridad-${tarea.prioridad}`
  );
  contenedor.classList.toggle("completada", tarea.completada);

  const botonCompletar = document.createElement("button");
  botonCompletar.classList.add("boton-completar-tarea");
  botonCompletar.type = "button";
  botonCompletar.textContent = "✓";
  botonCompletar.setAttribute(
    "aria-label",
    tarea.completada
      ? `Marcar "${tarea.titulo}" como pendiente`
      : `Marcar "${tarea.titulo}" como completada`
  );
  botonCompletar.addEventListener("click", () => {
    void cambiarEstadoTarea(tarea);
  });

  const informacion = document.createElement("div");
  informacion.classList.add("tarea-informacion");

  const titulo = document.createElement("strong");
  titulo.textContent = tarea.titulo;

  const detalle = document.createElement("div");
  detalle.classList.add("tarea-detalle");

  const categoria = document.createElement("span");
  categoria.classList.add("tarea-categoria");
  categoria.textContent =
    nombresCategoriasTarea[tarea.categoria] ?? tarea.categoria;

  const prioridad = document.createElement("span");
  prioridad.classList.add(
    "tarea-prioridad",
    tarea.prioridad
  );
  prioridad.textContent = `Prioridad ${tarea.prioridad}`;

  detalle.append(categoria, prioridad);
  informacion.append(titulo, detalle);

  const horario = document.createElement("span");
  horario.classList.add("tarea-horario");
  horario.textContent = convertirHora(tarea.hora);

  const acciones = document.createElement("div");
  acciones.classList.add("tarea-acciones");

  const botonEditar = document.createElement("button");
  botonEditar.classList.add("boton-editar-tarea");
  botonEditar.type = "button";
  botonEditar.textContent = "Editar";
  botonEditar.setAttribute(
    "aria-label",
    `Editar ${tarea.titulo}`
  );
  botonEditar.addEventListener("click", () => {
    editarTarea(tarea);
  });

  const botonEliminar = document.createElement("button");
  botonEliminar.classList.add("boton-eliminar-tarea");
  botonEliminar.type = "button";
  botonEliminar.textContent = "×";
  botonEliminar.setAttribute(
    "aria-label",
    `Eliminar ${tarea.titulo}`
  );
  botonEliminar.addEventListener("click", () => {
    void eliminarTarea(tarea);
  });

  acciones.append(botonEditar, botonEliminar);
  contenedor.append(
    botonCompletar,
    informacion,
    horario,
    acciones
  );

  return contenedor;
}

function renderizarRutina() {
  const { rutina } = elementos;
  const tareasFiltradas = obtenerTareasFiltradas();

  actualizarResumenRutina();
  actualizarIndicadoresRutina();
  rutina.lista.innerHTML = "";

  if (tareasFiltradas.length === 0) {
    const mensaje = document.createElement("p");
    mensaje.classList.add("sin-tareas");

    const hayTareasEnLaFecha =
      obtenerTareasPorFecha(
        rutina.fechaSeleccionada.value
      ).length > 0;

    mensaje.textContent = hayTareasEnLaFecha
      ? "No hay tareas que coincidan con los filtros."
      : "Todavía no cargaste tareas para este día.";

    rutina.lista.append(mensaje);
    return;
  }

  tareasFiltradas.forEach((tarea) => {
    rutina.lista.append(crearElementoTarea(tarea));
  });
}

function restablecerFormularioTarea() {
  const { rutina } = elementos;

  estado.tareaEditandoId = null;
  rutina.formulario.reset();
  rutina.fecha.value =
    rutina.fechaSeleccionada.value || obtenerFechaActual();
  rutina.tituloFormulario.textContent = "Agregar tarea";
  rutina.botonGuardar.textContent = "Guardar tarea";
  rutina.botonCancelar.classList.add("oculto");
}

function enfocarFormularioTarea() {
  elementos.rutina.formulario.scrollIntoView({
    behavior: "smooth",
    block: "center"
  });

  elementos.rutina.nombre.focus({
    preventScroll: true
  });
}

function iniciarNuevaTarea() {
  restablecerFormularioTarea();
  enfocarFormularioTarea();
}

function editarTarea(tarea) {
  const { rutina } = elementos;

  estado.tareaEditandoId = tarea.id;
  rutina.nombre.value = tarea.titulo;
  rutina.fecha.value = tarea.fecha;
  rutina.hora.value = tarea.hora?.slice(0, 5) ?? "";
  rutina.categoria.value = tarea.categoria;
  rutina.prioridad.value = tarea.prioridad;
  rutina.tituloFormulario.textContent = "Editar tarea";
  rutina.botonGuardar.textContent = "Guardar cambios";
  rutina.botonCancelar.classList.remove("oculto");

  enfocarFormularioTarea();
}

async function cargarTareas() {
  const { rutina } = elementos;

  rutina.lista.innerHTML =
    '<p class="sin-tareas">Cargando tu rutina...</p>';

  const { data, error } = await supabaseClient
    .from("tareas")
    .select(
      "id, titulo, fecha, hora, categoria, prioridad, completada, creado_en"
    )
    .order("fecha", { ascending: true })
    .order("hora", { ascending: true, nullsFirst: false })
    .order("creado_en", { ascending: true });

  if (error) {
    console.error(error);
    estado.tareas = [];
    actualizarResumenRutina();
    actualizarIndicadoresRutina();
    rutina.lista.innerHTML =
      '<p class="sin-tareas">No se pudo cargar la rutina. Revisá que hayas ejecutado el archivo SQL de este módulo.</p>';
    return;
  }

  estado.tareas = data ?? [];
  renderizarRutina();
}

async function guardarTarea(evento) {
  evento.preventDefault();

  const { rutina } = elementos;
  const tareaEditandoId = estado.tareaEditandoId;
  const datosTarea = {
    titulo: rutina.nombre.value.trim(),
    fecha: rutina.fecha.value,
    hora: rutina.hora.value || null,
    categoria: rutina.categoria.value,
    prioridad: rutina.prioridad.value
  };

  rutina.botonGuardar.disabled = true;

  try {
    let consulta = supabaseClient.from("tareas");

    consulta = tareaEditandoId
      ? consulta
          .update(datosTarea)
          .eq("id", tareaEditandoId)
      : consulta.insert(datosTarea);

    const { error } = await consulta;

    if (error) {
      throw error;
    }

    rutina.fechaSeleccionada.value = datosTarea.fecha;
    restablecerFormularioTarea();
    await cargarTareas();
    rutina.nombre.focus();
  } catch (error) {
    console.error(error);
    window.alert(
      tareaEditandoId
        ? `No se pudo actualizar la tarea: ${error.message}`
        : `No se pudo guardar la tarea: ${error.message}`
    );
  } finally {
    rutina.botonGuardar.disabled = false;
  }
}

async function cambiarEstadoTarea(tarea) {
  const { error } = await supabaseClient
    .from("tareas")
    .update({ completada: !tarea.completada })
    .eq("id", tarea.id);

  if (error) {
    console.error(error);
    window.alert("No se pudo cambiar el estado de la tarea.");
    return;
  }

  tarea.completada = !tarea.completada;
  renderizarRutina();
}

async function eliminarTarea(tarea) {
  const confirmacion = window.confirm(
    `¿Querés eliminar "${tarea.titulo}"?`
  );

  if (!confirmacion) {
    return;
  }

  const { error } = await supabaseClient
    .from("tareas")
    .delete()
    .eq("id", tarea.id);

  if (error) {
    console.error(error);
    window.alert("No se pudo eliminar la tarea.");
    return;
  }

  estado.tareas = estado.tareas.filter((item) => {
    return item.id !== tarea.id;
  });

  if (estado.tareaEditandoId === tarea.id) {
    restablecerFormularioTarea();
  }

  renderizarRutina();
}

function mostrarRutinaDeHoy() {
  elementos.rutina.fechaSeleccionada.value =
    obtenerFechaActual();

  if (!estado.tareaEditandoId) {
    elementos.rutina.fecha.value = obtenerFechaActual();
  }

  renderizarRutina();
}

function cambiarFechaRutina() {
  if (!estado.tareaEditandoId) {
    elementos.rutina.fecha.value =
      elementos.rutina.fechaSeleccionada.value;
  }

  renderizarRutina();
}

/* =========================================================
   GIMNASIO
   ========================================================= */

function obtenerEjerciciosPorFecha(fecha) {
  return estado.ejercicios.filter((ejercicio) => {
    return ejercicio.fecha === fecha;
  });
}

function obtenerEjerciciosFiltrados() {
  const { gimnasio } = elementos;

  return obtenerEjerciciosPorFecha(
    gimnasio.fechaSeleccionada.value
  ).filter((ejercicio) => {
    const coincideEstado =
      gimnasio.filtroEstado.value === "todos" ||
      (gimnasio.filtroEstado.value === "completados" &&
        ejercicio.completado) ||
      (gimnasio.filtroEstado.value === "pendientes" &&
        !ejercicio.completado);

    const coincideGrupo =
      gimnasio.filtroGrupo.value === "todos" ||
      ejercicio.grupo_muscular === gimnasio.filtroGrupo.value;

    return coincideEstado && coincideGrupo;
  });
}

function calcularProgresoEjercicios(ejercicios) {
  const completados = ejercicios.filter((ejercicio) => {
    return ejercicio.completado;
  }).length;

  const series = ejercicios.reduce((total, ejercicio) => {
    return total + Number(ejercicio.series);
  }, 0);

  const porcentaje =
    ejercicios.length === 0
      ? 0
      : Math.round((completados / ejercicios.length) * 100);

  return {
    total: ejercicios.length,
    completados,
    pendientes: ejercicios.length - completados,
    series,
    porcentaje
  };
}

function obtenerNombreEntrenamiento(ejercicios) {
  const grupos = [
    ...new Set(
      ejercicios.map((ejercicio) => {
        return (
          nombresGruposMusculares[ejercicio.grupo_muscular] ??
          ejercicio.grupo_muscular
        );
      })
    )
  ];

  if (grupos.length === 0) {
    return "Día libre";
  }

  if (grupos.length <= 2) {
    return grupos.join(" + ");
  }

  return `${grupos[0]} + ${grupos.length - 1} grupos`;
}

function actualizarResumenGimnasio() {
  const { gimnasio } = elementos;
  const ejerciciosHoy = obtenerEjerciciosPorFecha(
    obtenerFechaActual()
  );
  const progreso = calcularProgresoEjercicios(ejerciciosHoy);

  gimnasio.entrenamientoResumen.textContent =
    obtenerNombreEntrenamiento(ejerciciosHoy);

  if (progreso.total === 0) {
    gimnasio.detalleResumen.textContent =
      "No tenés ejercicios programados para hoy.";
    return;
  }

  gimnasio.detalleResumen.textContent =
    `${progreso.total} ` +
    `${progreso.total === 1 ? "ejercicio" : "ejercicios"} · ` +
    `${progreso.series} ` +
    `${progreso.series === 1 ? "serie" : "series"}`;
}

function actualizarIndicadoresGimnasio() {
  const { gimnasio } = elementos;
  const fecha = gimnasio.fechaSeleccionada.value;
  const ejerciciosDelDia =
    obtenerEjerciciosPorFecha(fecha);
  const progreso =
    calcularProgresoEjercicios(ejerciciosDelDia);

  gimnasio.tituloDia.textContent = convertirFechaLarga(fecha);
  gimnasio.porcentaje.textContent =
    `${progreso.porcentaje}%`;
  gimnasio.barraProgreso.style.width =
    `${progreso.porcentaje}%`;
  gimnasio.completados.textContent =
    `${progreso.completados} / ${progreso.total}`;
  gimnasio.seriesTotales.textContent = progreso.series;

  gimnasio.textoCompletados.textContent =
    progreso.total === 0
      ? "Sin entrenamiento programado"
      : progreso.pendientes === 0
        ? "Entrenamiento completo"
        : `${progreso.pendientes} ` +
          `${progreso.pendientes === 1 ? "ejercicio pendiente" : "ejercicios pendientes"}`;

  gimnasio.textoSeries.textContent =
    progreso.series === 0
      ? "Todavía no agregaste ejercicios"
      : `${progreso.series} ` +
        `${progreso.series === 1 ? "serie planificada" : "series planificadas"}`;
}

function crearElementoEjercicio(ejercicio) {
  const contenedor = document.createElement("article");
  contenedor.classList.add("ejercicio-item");
  contenedor.classList.toggle(
    "completado",
    ejercicio.completado
  );

  const botonCompletar = document.createElement("button");
  botonCompletar.classList.add(
    "boton-completar-ejercicio"
  );
  botonCompletar.type = "button";
  botonCompletar.textContent = "✓";
  botonCompletar.setAttribute(
    "aria-label",
    ejercicio.completado
      ? `Marcar "${ejercicio.nombre}" como pendiente`
      : `Marcar "${ejercicio.nombre}" como completado`
  );
  botonCompletar.addEventListener("click", () => {
    void cambiarEstadoEjercicio(ejercicio);
  });

  const informacion = document.createElement("div");
  informacion.classList.add("ejercicio-informacion");

  const nombre = document.createElement("strong");
  nombre.textContent = ejercicio.nombre;

  const detalle = document.createElement("div");
  detalle.classList.add("ejercicio-detalle");

  const grupo = document.createElement("span");
  grupo.classList.add("ejercicio-grupo");
  grupo.textContent =
    nombresGruposMusculares[ejercicio.grupo_muscular] ??
    ejercicio.grupo_muscular;

  const datos = document.createElement("span");
  datos.classList.add("ejercicio-datos");

  const partesDatos = [
    `${ejercicio.series} series`,
    `${ejercicio.repeticiones} reps`
  ];

  if (
    ejercicio.peso !== null &&
    Number(ejercicio.peso) > 0
  ) {
    partesDatos.push(`${Number(ejercicio.peso)} kg`);
  }

  datos.textContent = partesDatos.join(" · ");
  detalle.append(grupo, datos);
  informacion.append(nombre, detalle);

  const acciones = document.createElement("div");
  acciones.classList.add("ejercicio-acciones");

  const botonEditar = document.createElement("button");
  botonEditar.classList.add("boton-editar-ejercicio");
  botonEditar.type = "button";
  botonEditar.textContent = "Editar";
  botonEditar.setAttribute(
    "aria-label",
    `Editar ${ejercicio.nombre}`
  );
  botonEditar.addEventListener("click", () => {
    editarEjercicio(ejercicio);
  });

  const botonEliminar = document.createElement("button");
  botonEliminar.classList.add(
    "boton-eliminar-ejercicio"
  );
  botonEliminar.type = "button";
  botonEliminar.textContent = "×";
  botonEliminar.setAttribute(
    "aria-label",
    `Eliminar ${ejercicio.nombre}`
  );
  botonEliminar.addEventListener("click", () => {
    void eliminarEjercicio(ejercicio);
  });

  acciones.append(botonEditar, botonEliminar);
  contenedor.append(
    botonCompletar,
    informacion,
    acciones
  );

  return contenedor;
}

function renderizarGimnasio() {
  const { gimnasio } = elementos;
  const ejerciciosFiltrados =
    obtenerEjerciciosFiltrados();

  actualizarResumenGimnasio();
  actualizarIndicadoresGimnasio();
  gimnasio.lista.innerHTML = "";

  if (ejerciciosFiltrados.length === 0) {
    const mensaje = document.createElement("p");
    mensaje.classList.add("sin-ejercicios");

    const hayEjerciciosEnLaFecha =
      obtenerEjerciciosPorFecha(
        gimnasio.fechaSeleccionada.value
      ).length > 0;

    mensaje.textContent = hayEjerciciosEnLaFecha
      ? "No hay ejercicios que coincidan con los filtros."
      : "Todavía no agregaste ejercicios para este día.";

    gimnasio.lista.append(mensaje);
    return;
  }

  ejerciciosFiltrados.forEach((ejercicio) => {
    gimnasio.lista.append(
      crearElementoEjercicio(ejercicio)
    );
  });
}

function restablecerFormularioEjercicio() {
  const { gimnasio } = elementos;

  estado.ejercicioEditandoId = null;
  gimnasio.formulario.reset();
  gimnasio.fecha.value =
    gimnasio.fechaSeleccionada.value || obtenerFechaActual();
  gimnasio.tituloFormulario.textContent =
    "Agregar ejercicio";
  gimnasio.botonGuardar.textContent = "Guardar ejercicio";
  gimnasio.botonCancelar.classList.add("oculto");
}

function enfocarFormularioEjercicio() {
  elementos.gimnasio.formulario.scrollIntoView({
    behavior: "smooth",
    block: "center"
  });

  elementos.gimnasio.nombre.focus({
    preventScroll: true
  });
}

function iniciarNuevoEjercicio() {
  restablecerFormularioEjercicio();
  enfocarFormularioEjercicio();
}

function editarEjercicio(ejercicio) {
  const { gimnasio } = elementos;

  estado.ejercicioEditandoId = ejercicio.id;
  gimnasio.nombre.value = ejercicio.nombre;
  gimnasio.fecha.value = ejercicio.fecha;
  gimnasio.grupo.value = ejercicio.grupo_muscular;
  gimnasio.series.value = ejercicio.series;
  gimnasio.repeticiones.value = ejercicio.repeticiones;
  gimnasio.peso.value = ejercicio.peso ?? "";
  gimnasio.tituloFormulario.textContent =
    "Editar ejercicio";
  gimnasio.botonGuardar.textContent = "Guardar cambios";
  gimnasio.botonCancelar.classList.remove("oculto");

  enfocarFormularioEjercicio();
}

async function cargarEjercicios() {
  const { gimnasio } = elementos;

  gimnasio.lista.innerHTML =
    '<p class="sin-ejercicios">Cargando tu entrenamiento...</p>';

  const { data, error } = await supabaseClient
    .from("ejercicios_gimnasio")
    .select(
      "id, nombre, fecha, grupo_muscular, series, repeticiones, peso, completado, creado_en"
    )
    .order("fecha", { ascending: true })
    .order("creado_en", { ascending: true });

  if (error) {
    console.error(error);
    estado.ejercicios = [];
    actualizarResumenGimnasio();
    actualizarIndicadoresGimnasio();
    gimnasio.lista.innerHTML =
      '<p class="sin-ejercicios">No se pudo cargar el entrenamiento. Revisá que hayas ejecutado el archivo SQL de este módulo.</p>';
    return;
  }

  estado.ejercicios = data ?? [];
  renderizarGimnasio();
}

async function guardarEjercicio(evento) {
  evento.preventDefault();

  const { gimnasio } = elementos;
  const ejercicioEditandoId =
    estado.ejercicioEditandoId;
  const datosEjercicio = {
    nombre: gimnasio.nombre.value.trim(),
    fecha: gimnasio.fecha.value,
    grupo_muscular: gimnasio.grupo.value,
    series: Number(gimnasio.series.value),
    repeticiones: gimnasio.repeticiones.value.trim(),
    peso: gimnasio.peso.value
      ? Number(gimnasio.peso.value)
      : null
  };

  gimnasio.botonGuardar.disabled = true;

  try {
    let consulta = supabaseClient.from(
      "ejercicios_gimnasio"
    );

    consulta = ejercicioEditandoId
      ? consulta
          .update(datosEjercicio)
          .eq("id", ejercicioEditandoId)
      : consulta.insert(datosEjercicio);

    const { error } = await consulta;

    if (error) {
      throw error;
    }

    gimnasio.fechaSeleccionada.value =
      datosEjercicio.fecha;
    restablecerFormularioEjercicio();
    await cargarEjercicios();
    gimnasio.nombre.focus();
  } catch (error) {
    console.error(error);
    window.alert(
      ejercicioEditandoId
        ? `No se pudo actualizar el ejercicio: ${error.message}`
        : `No se pudo guardar el ejercicio: ${error.message}`
    );
  } finally {
    gimnasio.botonGuardar.disabled = false;
  }
}

async function cambiarEstadoEjercicio(ejercicio) {
  const { error } = await supabaseClient
    .from("ejercicios_gimnasio")
    .update({ completado: !ejercicio.completado })
    .eq("id", ejercicio.id);

  if (error) {
    console.error(error);
    window.alert(
      "No se pudo cambiar el estado del ejercicio."
    );
    return;
  }

  ejercicio.completado = !ejercicio.completado;
  renderizarGimnasio();
}

async function eliminarEjercicio(ejercicio) {
  const confirmacion = window.confirm(
    `¿Querés eliminar "${ejercicio.nombre}"?`
  );

  if (!confirmacion) {
    return;
  }

  const { error } = await supabaseClient
    .from("ejercicios_gimnasio")
    .delete()
    .eq("id", ejercicio.id);

  if (error) {
    console.error(error);
    window.alert("No se pudo eliminar el ejercicio.");
    return;
  }

  estado.ejercicios = estado.ejercicios.filter(
    (item) => {
      return item.id !== ejercicio.id;
    }
  );

  if (estado.ejercicioEditandoId === ejercicio.id) {
    restablecerFormularioEjercicio();
  }

  renderizarGimnasio();
}

function mostrarGimnasioDeHoy() {
  elementos.gimnasio.fechaSeleccionada.value =
    obtenerFechaActual();

  if (!estado.ejercicioEditandoId) {
    elementos.gimnasio.fecha.value =
      obtenerFechaActual();
  }

  renderizarGimnasio();
}

function cambiarFechaGimnasio() {
  if (!estado.ejercicioEditandoId) {
    elementos.gimnasio.fecha.value =
      elementos.gimnasio.fechaSeleccionada.value;
  }

  renderizarGimnasio();
}

/* =========================================================
   ALIMENTACIÓN
   ========================================================= */

function obtenerComidasPorFecha(fecha) {
  return estado.comidas.filter((comida) => {
    return comida.fecha === fecha;
  });
}

function obtenerComidasFiltradas() {
  const { alimentacion } = elementos;

  return obtenerComidasPorFecha(
    alimentacion.fechaSeleccionada.value
  ).filter((comida) => {
    const coincideEstado =
      alimentacion.filtroEstado.value === "todas" ||
      (alimentacion.filtroEstado.value === "consumidas" &&
        comida.consumida) ||
      (alimentacion.filtroEstado.value === "pendientes" &&
        !comida.consumida);

    const coincideTipo =
      alimentacion.filtroTipo.value === "todas" ||
      comida.tipo_comida === alimentacion.filtroTipo.value;

    return coincideEstado && coincideTipo;
  });
}

function calcularProgresoComidas(comidas) {
  const consumidas = comidas.filter((comida) => {
    return comida.consumida;
  }).length;

  const calorias = comidas.reduce((total, comida) => {
    return total + Number(comida.calorias ?? 0);
  }, 0);

  const porcentaje =
    comidas.length === 0
      ? 0
      : Math.round((consumidas / comidas.length) * 100);

  return {
    total: comidas.length,
    consumidas,
    pendientes: comidas.length - consumidas,
    calorias,
    porcentaje
  };
}

function ordenarComidasPorHora(comidas) {
  return [...comidas].sort((comidaA, comidaB) => {
    const horaA = comidaA.hora ?? "99:99";
    const horaB = comidaB.hora ?? "99:99";

    return horaA.localeCompare(horaB);
  });
}

function obtenerProximaComida(comidas) {
  const pendientes = ordenarComidasPorHora(
    comidas.filter((comida) => {
      return !comida.consumida;
    })
  );

  if (pendientes.length === 0) {
    return null;
  }

  const ahora = new Date();
  const horaActual =
    `${String(ahora.getHours()).padStart(2, "0")}:` +
    `${String(ahora.getMinutes()).padStart(2, "0")}`;

  return (
    pendientes.find((comida) => {
      return !comida.hora || comida.hora.slice(0, 5) >= horaActual;
    }) ?? pendientes[0]
  );
}

function actualizarResumenAlimentacion() {
  const { alimentacion } = elementos;
  const comidasHoy = obtenerComidasPorFecha(
    obtenerFechaActual()
  );
  const progreso = calcularProgresoComidas(comidasHoy);
  const proximaComida = obtenerProximaComida(comidasHoy);

  if (progreso.total === 0) {
    alimentacion.proximaComidaResumen.textContent = "Sin plan";
    alimentacion.detalleResumen.textContent =
      "No tenés comidas programadas para hoy.";
    return;
  }

  if (!proximaComida) {
    alimentacion.proximaComidaResumen.textContent =
      "Plan completo";
    alimentacion.detalleResumen.textContent =
      `Completaste ${progreso.total} ` +
      `${progreso.total === 1 ? "comida" : "comidas"} hoy.`;
    return;
  }

  alimentacion.proximaComidaResumen.textContent =
    nombresTiposComida[proximaComida.tipo_comida] ??
    proximaComida.tipo_comida;
  alimentacion.detalleResumen.textContent =
    `${proximaComida.nombre} · ` +
    convertirHora(proximaComida.hora);
}

function actualizarIndicadoresAlimentacion() {
  const { alimentacion } = elementos;
  const fecha = alimentacion.fechaSeleccionada.value;
  const comidasDelDia = obtenerComidasPorFecha(fecha);
  const progreso = calcularProgresoComidas(comidasDelDia);

  alimentacion.tituloDia.textContent =
    convertirFechaLarga(fecha);
  alimentacion.porcentaje.textContent =
    `${progreso.porcentaje}%`;
  alimentacion.barraProgreso.style.width =
    `${progreso.porcentaje}%`;
  alimentacion.consumidas.textContent =
    `${progreso.consumidas} / ${progreso.total}`;
  alimentacion.calorias.textContent =
    progreso.calorias.toLocaleString("es-AR");

  alimentacion.textoConsumidas.textContent =
    progreso.total === 0
      ? "Sin comidas programadas"
      : progreso.pendientes === 0
        ? "Plan diario completo"
        : `${progreso.pendientes} ` +
          `${progreso.pendientes === 1 ? "comida pendiente" : "comidas pendientes"}`;

  alimentacion.textoCalorias.textContent =
    progreso.calorias === 0
      ? "Información opcional"
      : `${progreso.calorias.toLocaleString("es-AR")} kcal planificadas`;
}

function crearElementoComida(comida) {
  const contenedor = document.createElement("article");
  contenedor.classList.add("comida-item");
  contenedor.classList.toggle("consumida", comida.consumida);

  const botonCompletar = document.createElement("button");
  botonCompletar.classList.add("boton-completar-comida");
  botonCompletar.type = "button";
  botonCompletar.textContent = "✓";
  botonCompletar.setAttribute(
    "aria-label",
    comida.consumida
      ? `Marcar "${comida.nombre}" como pendiente`
      : `Marcar "${comida.nombre}" como realizada`
  );
  botonCompletar.addEventListener("click", () => {
    void cambiarEstadoComida(comida);
  });

  const informacion = document.createElement("div");
  informacion.classList.add("comida-informacion");

  const nombre = document.createElement("strong");
  nombre.textContent = comida.nombre;

  const detalle = document.createElement("div");
  detalle.classList.add("comida-detalle");

  const tipo = document.createElement("span");
  tipo.classList.add("comida-tipo");
  tipo.textContent =
    nombresTiposComida[comida.tipo_comida] ??
    comida.tipo_comida;

  const datos = document.createElement("span");
  datos.classList.add("comida-datos");

  const partesDatos = [];

  if (comida.hora) {
    partesDatos.push(convertirHora(comida.hora));
  }

  if (comida.calorias !== null) {
    partesDatos.push(`${Number(comida.calorias)} kcal`);
  }

  if (comida.proteinas !== null) {
    partesDatos.push(`${Number(comida.proteinas)} g proteína`);
  }

  datos.textContent =
    partesDatos.length > 0
      ? partesDatos.join(" · ")
      : "Sin información nutricional";

  detalle.append(tipo, datos);
  informacion.append(nombre, detalle);

  const acciones = document.createElement("div");
  acciones.classList.add("comida-acciones");

  const botonEditar = document.createElement("button");
  botonEditar.classList.add("boton-editar-comida");
  botonEditar.type = "button";
  botonEditar.textContent = "Editar";
  botonEditar.setAttribute(
    "aria-label",
    `Editar ${comida.nombre}`
  );
  botonEditar.addEventListener("click", () => {
    editarComida(comida);
  });

  const botonEliminar = document.createElement("button");
  botonEliminar.classList.add("boton-eliminar-comida");
  botonEliminar.type = "button";
  botonEliminar.textContent = "×";
  botonEliminar.setAttribute(
    "aria-label",
    `Eliminar ${comida.nombre}`
  );
  botonEliminar.addEventListener("click", () => {
    void eliminarComida(comida);
  });

  acciones.append(botonEditar, botonEliminar);
  contenedor.append(
    botonCompletar,
    informacion,
    acciones
  );

  return contenedor;
}

function renderizarAlimentacion() {
  const { alimentacion } = elementos;
  const comidasFiltradas = ordenarComidasPorHora(
    obtenerComidasFiltradas()
  );

  actualizarResumenAlimentacion();
  actualizarIndicadoresAlimentacion();
  alimentacion.lista.innerHTML = "";

  if (comidasFiltradas.length === 0) {
    const mensaje = document.createElement("p");
    mensaje.classList.add("sin-comidas");

    const hayComidasEnLaFecha =
      obtenerComidasPorFecha(
        alimentacion.fechaSeleccionada.value
      ).length > 0;

    mensaje.textContent = hayComidasEnLaFecha
      ? "No hay comidas que coincidan con los filtros."
      : "Todavía no agregaste comidas para este día.";

    alimentacion.lista.append(mensaje);
    return;
  }

  comidasFiltradas.forEach((comida) => {
    alimentacion.lista.append(crearElementoComida(comida));
  });
}

function restablecerFormularioComida() {
  const { alimentacion } = elementos;

  estado.comidaEditandoId = null;
  alimentacion.formulario.reset();
  alimentacion.fecha.value =
    alimentacion.fechaSeleccionada.value ||
    obtenerFechaActual();
  alimentacion.tituloFormulario.textContent =
    "Agregar comida";
  alimentacion.botonGuardar.textContent = "Guardar comida";
  alimentacion.botonCancelar.classList.add("oculto");
}

function enfocarFormularioComida() {
  elementos.alimentacion.formulario.scrollIntoView({
    behavior: "smooth",
    block: "center"
  });

  elementos.alimentacion.nombre.focus({
    preventScroll: true
  });
}

function iniciarNuevaComida() {
  restablecerFormularioComida();
  enfocarFormularioComida();
}

function editarComida(comida) {
  const { alimentacion } = elementos;

  estado.comidaEditandoId = comida.id;
  alimentacion.nombre.value = comida.nombre;
  alimentacion.fecha.value = comida.fecha;
  alimentacion.hora.value = comida.hora?.slice(0, 5) ?? "";
  alimentacion.tipo.value = comida.tipo_comida;
  alimentacion.caloriasFormulario.value =
    comida.calorias ?? "";
  alimentacion.proteinas.value = comida.proteinas ?? "";
  alimentacion.tituloFormulario.textContent =
    "Editar comida";
  alimentacion.botonGuardar.textContent = "Guardar cambios";
  alimentacion.botonCancelar.classList.remove("oculto");

  enfocarFormularioComida();
}

async function cargarComidas() {
  const { alimentacion } = elementos;

  alimentacion.lista.innerHTML =
    '<p class="sin-comidas">Cargando tu plan de alimentación...</p>';

  const { data, error } = await supabaseClient
    .from("comidas")
    .select(
      "id, nombre, fecha, hora, tipo_comida, calorias, proteinas, consumida, creado_en"
    )
    .order("fecha", { ascending: true })
    .order("hora", { ascending: true, nullsFirst: false })
    .order("creado_en", { ascending: true });

  if (error) {
    console.error(error);
    estado.comidas = [];
    actualizarResumenAlimentacion();
    actualizarIndicadoresAlimentacion();
    alimentacion.lista.innerHTML =
      '<p class="sin-comidas">No se pudo cargar el plan. Revisá que hayas ejecutado el archivo SQL de este módulo.</p>';
    return;
  }

  estado.comidas = data ?? [];
  renderizarAlimentacion();
}

async function guardarComida(evento) {
  evento.preventDefault();

  const { alimentacion } = elementos;
  const comidaEditandoId = estado.comidaEditandoId;
  const datosComida = {
    nombre: alimentacion.nombre.value.trim(),
    fecha: alimentacion.fecha.value,
    hora: alimentacion.hora.value || null,
    tipo_comida: alimentacion.tipo.value,
    calorias: alimentacion.caloriasFormulario.value
      ? Number(alimentacion.caloriasFormulario.value)
      : null,
    proteinas: alimentacion.proteinas.value
      ? Number(alimentacion.proteinas.value)
      : null
  };

  alimentacion.botonGuardar.disabled = true;

  try {
    let consulta = supabaseClient.from("comidas");

    consulta = comidaEditandoId
      ? consulta
          .update(datosComida)
          .eq("id", comidaEditandoId)
      : consulta.insert(datosComida);

    const { error } = await consulta;

    if (error) {
      throw error;
    }

    alimentacion.fechaSeleccionada.value =
      datosComida.fecha;
    restablecerFormularioComida();
    await cargarComidas();
    alimentacion.nombre.focus();
  } catch (error) {
    console.error(error);
    window.alert(
      comidaEditandoId
        ? `No se pudo actualizar la comida: ${error.message}`
        : `No se pudo guardar la comida: ${error.message}`
    );
  } finally {
    alimentacion.botonGuardar.disabled = false;
  }
}

async function cambiarEstadoComida(comida) {
  const { error } = await supabaseClient
    .from("comidas")
    .update({ consumida: !comida.consumida })
    .eq("id", comida.id);

  if (error) {
    console.error(error);
    window.alert("No se pudo cambiar el estado de la comida.");
    return;
  }

  comida.consumida = !comida.consumida;
  renderizarAlimentacion();
}

async function eliminarComida(comida) {
  const confirmacion = window.confirm(
    `¿Querés eliminar "${comida.nombre}"?`
  );

  if (!confirmacion) {
    return;
  }

  const { error } = await supabaseClient
    .from("comidas")
    .delete()
    .eq("id", comida.id);

  if (error) {
    console.error(error);
    window.alert("No se pudo eliminar la comida.");
    return;
  }

  estado.comidas = estado.comidas.filter((item) => {
    return item.id !== comida.id;
  });

  if (estado.comidaEditandoId === comida.id) {
    restablecerFormularioComida();
  }

  renderizarAlimentacion();
}

function mostrarAlimentacionDeHoy() {
  elementos.alimentacion.fechaSeleccionada.value =
    obtenerFechaActual();

  if (!estado.comidaEditandoId) {
    elementos.alimentacion.fecha.value =
      obtenerFechaActual();
  }

  renderizarAlimentacion();
}

function cambiarFechaAlimentacion() {
  if (!estado.comidaEditandoId) {
    elementos.alimentacion.fecha.value =
      elementos.alimentacion.fechaSeleccionada.value;
  }

  renderizarAlimentacion();
}

/* =========================================================
   CARGA Y LIMPIEZA DE DATOS DEL USUARIO
   ========================================================= */

async function cargarDatosUsuario() {
  await Promise.all([
    cargarMediosPago(),
    cargarMovimientos(),
    cargarTareas(),
    cargarEjercicios(),
    cargarComidas()
  ]);

  renderizarMediosPago();
  actualizarFinanzas();
}

function limpiarDatosUsuario() {
  estado.preferenciasColores = {
    ...coloresPersonalizadosPredeterminados
  };
  estado.temaServidor = null;
  estado.movimientos = [];
  estado.mediosPago = [];
  estado.tareas = [];
  estado.ejercicios = [];
  estado.comidas = [];

  restablecerFormularioMovimiento();
  elementos.rutina.fechaSeleccionada.value =
    obtenerFechaActual();
  elementos.rutina.filtroEstado.value = "todas";
  elementos.rutina.filtroCategoria.value = "todas";
  restablecerFormularioTarea();
  elementos.gimnasio.fechaSeleccionada.value =
    obtenerFechaActual();
  elementos.gimnasio.filtroEstado.value = "todos";
  elementos.gimnasio.filtroGrupo.value = "todos";
  restablecerFormularioEjercicio();
  elementos.alimentacion.fechaSeleccionada.value =
    obtenerFechaActual();
  elementos.alimentacion.filtroEstado.value = "todas";
  elementos.alimentacion.filtroTipo.value = "todas";
  restablecerFormularioComida();
  sincronizarFormularioPersonalizacion(
    estado.preferenciasColores
  );
  mostrarMensajePersonalizacion("");
  reiniciarFiltros();
  actualizarSelectoresMediosPago();
  actualizarFinanzas();
  renderizarMediosPago();
  renderizarRutina();
  renderizarGimnasio();
  renderizarAlimentacion();
}

/* =========================================================
   EVENTOS
   ========================================================= */

elementos.apariencia.selector.addEventListener(
  "change",
  () => {
    const temaSeleccionado =
      elementos.apariencia.selector.value;

    aplicarTema(temaSeleccionado);
    void guardarTemaActivo(temaSeleccionado);
  }
);

[
  elementos.personalizacion.colorPrincipal,
  elementos.personalizacion.colorSecundario,
  elementos.personalizacion.colorBotones,
  elementos.personalizacion.colorFondo
].forEach((campoColor) => {
  campoColor.addEventListener(
    "input",
    actualizarVistaPreviaPersonalizacion
  );
});

elementos.personalizacion.formulario.addEventListener(
  "submit",
  guardarPersonalizacion
);

elementos.personalizacion.botonDescartar.addEventListener(
  "click",
  descartarCambiosPersonalizacion
);

elementos.personalizacion.botonRestaurar.addEventListener(
  "click",
  () => {
    void restaurarColoresPredeterminados();
  }
);

elementos.navegacion.botonMenu.addEventListener(
  "click",
  alternarMenu
);

elementos.navegacion.botonCerrar.addEventListener(
  "click",
  cerrarMenu
);

elementos.navegacion.fondoMenu.addEventListener(
  "click",
  cerrarMenu
);

elementos.navegacion.enlaces.forEach((enlace) => {
  enlace.addEventListener("click", () => {
    cambiarVista(enlace);
  });
});

elementos.autenticacion.pestanas.forEach((pestana) => {
  pestana.addEventListener("click", () => {
    cambiarModoAuth(pestana.dataset.modo);
  });
});

elementos.autenticacion.formulario.addEventListener(
  "submit",
  enviarFormularioAuth
);

elementos.autenticacion.botonSalir.addEventListener(
  "click",
  () => {
    void cerrarSesion();
  }
);

elementos.movimientos.formulario.addEventListener(
  "submit",
  guardarMovimiento
);

elementos.movimientos.botonAgregar.addEventListener(
  "click",
  iniciarNuevoMovimiento
);

elementos.movimientos.botonCancelar.addEventListener(
  "click",
  restablecerFormularioMovimiento
);

[
  elementos.movimientos.tipo,
  elementos.movimientos.medioPago
].forEach((selector) => {
  selector.addEventListener(
    "change",
    actualizarDisponibilidadCuotas
  );
});

elementos.movimientos.compraEnCuotas.addEventListener(
  "change",
  actualizarDisponibilidadCuotas
);

[
  elementos.movimientos.monto,
  elementos.movimientos.cantidadCuotas
].forEach((campo) => {
  campo.addEventListener("input", actualizarResumenCuotas);
});

[
  elementos.filtros.mes,
  elementos.filtros.tipo,
  elementos.filtros.categoria,
  elementos.filtros.medio
].forEach((filtro) => {
  filtro.addEventListener("change", actualizarFinanzas);
});

elementos.filtros.botonLimpiar.addEventListener(
  "click",
  limpiarFiltros
);

elementos.mediosPago.botonNuevo.addEventListener(
  "click",
  alternarFormularioMedio
);

elementos.mediosPago.tipo.addEventListener(
  "change",
  actualizarCampoUltimos4
);

elementos.mediosPago.ultimos4.addEventListener(
  "input",
  () => {
    elementos.mediosPago.ultimos4.value =
      elementos.mediosPago.ultimos4.value
        .replace(/\D/g, "")
        .slice(0, 4);
  }
);

elementos.mediosPago.formulario.addEventListener(
  "submit",
  crearMedioPago
);

elementos.rutina.botonAgregar.addEventListener(
  "click",
  iniciarNuevaTarea
);

elementos.rutina.formulario.addEventListener(
  "submit",
  guardarTarea
);

elementos.rutina.botonCancelar.addEventListener(
  "click",
  restablecerFormularioTarea
);

elementos.rutina.botonHoy.addEventListener(
  "click",
  mostrarRutinaDeHoy
);

elementos.rutina.fechaSeleccionada.addEventListener(
  "change",
  cambiarFechaRutina
);

[
  elementos.rutina.filtroEstado,
  elementos.rutina.filtroCategoria
].forEach((filtro) => {
  filtro.addEventListener("change", renderizarRutina);
});

elementos.gimnasio.botonAgregar.addEventListener(
  "click",
  iniciarNuevoEjercicio
);

elementos.gimnasio.formulario.addEventListener(
  "submit",
  guardarEjercicio
);

elementos.gimnasio.botonCancelar.addEventListener(
  "click",
  restablecerFormularioEjercicio
);

elementos.gimnasio.botonHoy.addEventListener(
  "click",
  mostrarGimnasioDeHoy
);

elementos.gimnasio.fechaSeleccionada.addEventListener(
  "change",
  cambiarFechaGimnasio
);

[
  elementos.gimnasio.filtroEstado,
  elementos.gimnasio.filtroGrupo
].forEach((filtro) => {
  filtro.addEventListener("change", renderizarGimnasio);
});

elementos.alimentacion.botonAgregar.addEventListener(
  "click",
  iniciarNuevaComida
);

elementos.alimentacion.formulario.addEventListener(
  "submit",
  guardarComida
);

elementos.alimentacion.botonCancelar.addEventListener(
  "click",
  restablecerFormularioComida
);

elementos.alimentacion.botonHoy.addEventListener(
  "click",
  mostrarAlimentacionDeHoy
);

elementos.alimentacion.fechaSeleccionada.addEventListener(
  "change",
  cambiarFechaAlimentacion
);

[
  elementos.alimentacion.filtroEstado,
  elementos.alimentacion.filtroTipo
].forEach((filtro) => {
  filtro.addEventListener(
    "change",
    renderizarAlimentacion
  );
});

/* =========================================================
   INICIALIZACIÓN
   ========================================================= */

cargarTemaPreferido();
sincronizarFormularioPersonalizacion(
  estado.preferenciasColores
);
actualizarCampoUltimos4();
actualizarSelectoresMediosPago();
restablecerFormularioMovimiento();
elementos.rutina.fechaSeleccionada.value =
  obtenerFechaActual();
restablecerFormularioTarea();
elementos.gimnasio.fechaSeleccionada.value =
  obtenerFechaActual();
restablecerFormularioEjercicio();
elementos.alimentacion.fechaSeleccionada.value =
  obtenerFechaActual();
restablecerFormularioComida();
actualizarFinanzas();
renderizarRutina();
renderizarGimnasio();
renderizarAlimentacion();

supabaseClient.auth.onAuthStateChange((_evento, sesion) => {
  void aplicarSesion(sesion);
});

const {
  data: { session: sesionInicial }
} = await supabaseClient.auth.getSession();

await aplicarSesion(sesionInicial);
