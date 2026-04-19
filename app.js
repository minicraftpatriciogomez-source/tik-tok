function mostrarInfo(tipo) {

    let contenido = "";

    if (tipo === "que es tik tok") {
        contenido = "<h2>que es tik tok</h2><p> tik tok es una aplicacion que es muy famosa por que suben contenido de <br>15 segundo  lo que hace que no te despegues del telefono por <br>un buen rato se hiso popular en 2018  asta hora  </p>";
    }

    if (tipo === "tipos de contenidos") {
        contenido = "<h2>tipos de contenidos</h2><p> en tik tok hay muchos contenido por ejemplo hay de comedia deportes musicas anime cosina tutoriales <br> animales cursos estilos de vida  memes y edit por  ejemplo los del messi </p>";
    }

    if (tipo === "artistas o famosos que lo usan") {
        contenido = "<h2>artistas o famosos que lo usan</h2><p> hay muchos artistas famosos que lo usan por ejemplo paulo londra  cristianop ronaldo tito dble p dandy  arturo escron pilin alfredo@soyyo <br>cachirula paulo londra todos los pauw patrol  esequiel paulo londra  entre mas grandes</p>";
    }

    document.getElementById("info").innerHTML = contenido;
}