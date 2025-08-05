

// Función para transformar listado a la estructura de _tours
const transformListadoToTours = (listado) => 
  listado.map((item, index) => {

    const images = [item.imagenPrincipal, item.imagenDos, item.imagentres];

    return {
      id: item.id,
      titulo: item.titulo,
      descripcion: item.descripcion,
      telefono: item.telefono,
      images,
    };
  });

// Listado original
const listado = [
  {
    id: "1",
    titulo: "Sección 1",
    descripcion: "Próximamente encontraras una sección para poder dar a conocer tus productos y servicios",
    telefono: "4455998874",
    imagenPrincipal: "/assets/images/clasificados/1.jpg",
    imagenDos: "/assets/images/clasificados/2.jpg",
    imagentres: "/assets/images/clasificados/1.jpg",
  },
  {
    id: "2",
    titulo: "Sección 2",
    descripcion: "Contrary to popular belief, Lorem Ipsum is not simply random text. It has roots in a piece of classical Latin literature from 45 BC, making it over 2000 years old. Richard McClintock, a Latin professor at Hampden-Sydney College in Virginia, looked up one of the more obscure Latin words, consectetur, from a Lorem Ipsum passage, and going through the cites of the word in classical literature, discovered the undoubtable source. Lorem Ipsum comes from sections 1.10.32 and 1.10.33 of (The Extremes of Good and Evil) by Cicero, written in 45 BC. This book is a treatise on the theory of ethics, very popular during the Renaissance. The first line of Lorem Ipsum, comes from a line in section 1.10.32.",
    telefono: "4455998874",
    imagenPrincipal: "/assets/images/clasificados/2.jpg",
    imagenDos: "/assets/images/clasificados/1.jpg",
    imagentres: "/assets/images/clasificados/1.jpg",
  },
  {
    id: "3",
    titulo: "Sección 3",
    descripcion: "Contrary to popular belief, Lorem Ipsum is not simply random text. It has roots in a piece of classical Latin literature from 45 BC, making it over 2000 years old. Richard McClintock, a Latin professor at Hampden-Sydney College in Virginia, looked up one of the more obscure Latin words, consectetur, from a Lorem Ipsum passage, and going through the cites of the word in classical literature, discovered the undoubtable source. Lorem Ipsum comes from sections 1.10.32 and 1.10.33 of (The Extremes of Good and Evil) by Cicero, written in 45 BC. This book is a treatise on the theory of ethics, very popular during the Renaissance. The first line of Lorem Ipsum, comes from a line in section 1.10.32.",
    telefono: "4455998874",
    imagenPrincipal: "/assets/images/clasificados/2.jpg",
    imagenDos: "/assets/images/clasificados/1.jpg",
    imagentres: "/assets/images/clasificados/1.jpg",
  },
  {
    id: "4",
    titulo: "Sección 4",
    descripcion: "Contrary to popular belief, Lorem Ipsum is not simply random text. It has roots in a piece of classical Latin literature from 45 BC, making it over 2000 years old. Richard McClintock, a Latin professor at Hampden-Sydney College in Virginia, looked up one of the more obscure Latin words, consectetur, from a Lorem Ipsum passage, and going through the cites of the word in classical literature, discovered the undoubtable source. Lorem Ipsum comes from sections 1.10.32 and 1.10.33 of (The Extremes of Good and Evil) by Cicero, written in 45 BC. This book is a treatise on the theory of ethics, very popular during the Renaissance. The first line of Lorem Ipsum, comes from a line in section 1.10.32.",
    telefono: "4455998874",
    imagenPrincipal: "/assets/images/clasificados/2.jpg",
    imagenDos: "/assets/images/clasificados/1.jpg",
    imagentres: "/assets/images/clasificados/1.jpg",
  },
  {
    id: "5",
    titulo: "Sección 5",
    descripcion: "Contrary to popular belief, Lorem Ipsum is not simply random text. It has roots in a piece of classical Latin literature from 45 BC, making it over 2000 years old. Richard McClintock, a Latin professor at Hampden-Sydney College in Virginia, looked up one of the more obscure Latin words, consectetur, from a Lorem Ipsum passage, and going through the cites of the word in classical literature, discovered the undoubtable source. Lorem Ipsum comes from sections 1.10.32 and 1.10.33 of (The Extremes of Good and Evil) by Cicero, written in 45 BC. This book is a treatise on the theory of ethics, very popular during the Renaissance. The first line of Lorem Ipsum, comes from a line in section 1.10.32.",
    telefono: "4455998874",
    imagenPrincipal: "/assets/images/clasificados/2.jpg",
    imagenDos: "/assets/images/clasificados/1.jpg",
    imagentres: "/assets/images/clasificados/1.jpg",
  },
];

// Transformar listado a la estructura de _tours
const transformedClasificados = transformListadoToTours(listado);

// Exportar los datos transformados
export { transformedClasificados as _clasificados };