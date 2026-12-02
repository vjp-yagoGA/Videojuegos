export function buscarPorTexto(lista, texto) {
  const textoBuscado = texto.toLowerCase();

  return lista.filter((juego) =>
    `${juego.titulo} ${juego.genero}`.toLowerCase().includes(textoBuscado)
  );
}

export function ordenar(lista, criterio) {
  const copia = [...lista];

  if (criterio === "titulo") {
    copia.sort((juegoA, juegoB) =>
      juegoA.titulo.localeCompare(juegoB.titulo)
    );
  } else if (criterio === "horasJugadas") {
    copia.sort((juegoA, juegoB) =>
      juegoA.horasJugadas - juegoB.horasJugadas
    );
  } else if (criterio !== "ninguno") {
    throw new RangeError("El criterio de ordenación no es válido.");
  }

  return copia;
}

export function anadir(lista, juego) {
  const idSiguiente = lista.reduce(
    (mayorId, juegoActual) => Math.max(mayorId, juegoActual.id),
    0
  ) + 1;

  juego.id = idSiguiente;
  lista.push(juego);
  return idSiguiente;
}

export function eliminarPorId(lista, id) {
  let indiceEncontrado = -1;

  for (let indice = 0; indice < lista.length; indice++) {
    if (lista[indice].id === id) {
      indiceEncontrado = indice;
      break;
    }
  }

  if (indiceEncontrado === -1) {
    return false;
  }

  lista.splice(indiceEncontrado, 1);
  return true;
}

export function estadisticas(lista, campo = "horasJugadas") {
  if (!Array.isArray(lista) || lista.length === 0) {
    return null;
  }

  const valores = lista.map((juego) => juego[campo]);

  if (valores.some((valor) =>
    typeof valor !== "number" || !Number.isFinite(valor)
  )) {
    return null;
  }

  let total = 0;
  let maximo = valores[0];
  let indiceMaximo = 0;

  for (let indice = 0; indice < valores.length; indice++) {
    total += valores[indice];

    if (valores[indice] > maximo) {
      maximo = valores[indice];
      indiceMaximo = indice;
    }
  }

  const media = total / valores.length;
  const juegoConValorMaximo = lista[indiceMaximo];

  return { total, media, maximo, juegoConValorMaximo };
}
