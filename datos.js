/*
 * =====================================================================
 *  DATOS DE EL PEREGRINO DE LA MEDIANOCHE
 * =====================================================================
 *  Este es el ÚNICO archivo que hay que tocar para publicar un capítulo.
 *
 *  Para publicar una entrega nueva:
 *    1. Sube la portada del episodio (por ejemplo, portada-cap7.jpg).
 *    2. Sube su expediente (por ejemplo, expediente-07.html).
 *    3. Rellena aquí su ficha: título, sinopsis, categoría y resumen
 *       del expediente, duración, portada y enlaces.
 *
 *  No hay que editar index.html, episodios.html ni expedientes.html:
 *  las tres páginas leen de este archivo. La portada de inicio muestra
 *  sola la última entrega publicada, y los contadores se calculan solos.
 *
 *  Una entrega se considera publicada solo cuando se cumplen las dos
 *  cosas: su fecha de estreno ya ha pasado Y su título está relleno.
 *  Así puedes dejar la ficha preparada antes del estreno y la web la
 *  desbloqueará sola a su hora (21:00, hora de Madrid). Mientras el
 *  título esté vacío, la tarjeta seguirá sellada y no se desvelará nada.
 *
 *  Las fichas van en orden cronológico. No cambies los nombres de los
 *  campos (codigo, titulo, fechaEstreno...), solo sus valores.
 * =====================================================================
 */

window.PEREGRINO_EPISODIOS = [
    {
        codigo: 'EP-01',
        expediente: 'EXP-01',
        etiqueta: 'CAPÍTULO 1',
        temporada: 'Temporada 1',
        titulo: 'Pesadillas, Sombras de la vigilia, y Muerte súbita nocturna',
        sinopsis: 'El viaje inaugural explora la parálisis del sueño, alucinaciones hipnagógicas y el enigma del Síndrome de Muerte Súbita Inexplicada Nocturna (Bangungut).',
        categoriaExpediente: 'Parasomnias y Neurobiología Onírica',
        resumenExpediente: 'Cuando la mente despierta antes que el cuerpo y las alucinaciones hipnagógicas proyectan sombras sobre el pecho, junto al enigma médico del Síndrome de Muerte Súbita Inexplicada Nocturna (Bangungut).',
        fechaEstreno: '2026-11-11T21:00:00+01:00',
        duracion: '29 min',
        portada: 'portada-cap1.jpg',
        ivooxUrl: 'https://go.ivoox.com/rf/183745440',
        spotifyUrl: 'https://open.spotify.com/episode/2bLen2Bs4HDA4EXHKiX4lk?si=1lAUI6OGQK-5N3ekAhXwow',
        expedienteUrl: 'expediente-01.html',
        voces: 'Serafín'
    },
    {
        codigo: 'EP-02',
        expediente: 'EXP-02',
        etiqueta: 'CAPÍTULO 2',
        temporada: 'Temporada 1',
        titulo: 'Alucinaciones, Sombras del Remordimiento y el Caso del Mignonette',
        sinopsis: 'El peso de la culpa y el remordimiento extremo desdibujan los límites entre lo real y lo imaginado, desde «Un Intruso en la Noche» hasta el naufragio del Mignonette en 1884.',
        categoriaExpediente: 'Alucinaciones, Culpa y Crónica Negra',
        resumenExpediente: 'El peso de la culpa y el remordimiento extremo desdibujan los límites entre lo real y lo imaginado, materializándose en presencias, susurros y el escalofriante caso real del naufragio del Mignonette en 1884.',
        fechaEstreno: '2026-11-18T21:00:00+01:00',
        duracion: '23 min',
        portada: 'portada-cap2.jpg',
        ivooxUrl: 'https://go.ivoox.com/sq/3253800',
        spotifyUrl: 'https://open.spotify.com/episode/52Ckh9gDF8oN1vAV6jpU2i?si=5180468245c54356',
        expedienteUrl: 'expediente-02.html',
        voces: 'Serafín'
    },
    {
        codigo: 'EP-03',
        expediente: 'EXP-03',
        etiqueta: 'CAPÍTULO 3',
        temporada: 'Temporada 1',
        titulo: 'Muerte Prematura, Ecos bajo Tierra y el Caso de Octavia Smith Hatcher',
        sinopsis: 'El miedo ancestral a ser dado por muerto o sepultado con vida, la catalepsia, el síndrome de Lázaro y el caso real de Octavia Smith Hatcher en Pikeville (1891).',
        categoriaExpediente: 'Muerte Prematura, Catalepsia y Crónica Negra',
        resumenExpediente: 'El miedo ancestral a ser dado por muerto o sepultado con vida, la catalepsia, el síndrome de Lázaro, los ataúdes de seguridad y el caso real de Octavia Smith Hatcher en Pikeville (1891).',
        fechaEstreno: '2026-11-25T21:00:00+01:00',
        duracion: '',
        portada: 'portada-cap3.jpg',
        ivooxUrl: 'https://go.ivoox.com/rf/184407556',
        spotifyUrl: 'https://open.spotify.com/episode/6WcqF4U2D6irhCYRrvIeuN?si=e977e61864a44879',
        expedienteUrl: 'expediente-03.html',
        voces: 'Serafín'
    },
    {
        codigo: 'EP-04',
        expediente: 'EXP-04',
        etiqueta: 'CAPÍTULO 4',
        temporada: 'Temporada 1',
        titulo: 'Zona Ciega: El Ángulo Muerto y la Sombra de BTK',
        sinopsis: 'Ceguera por desatención, visión en túnel y engaño perceptivo, desde «El Ángulo Muerto» hasta el caso real de Dennis Rader (BTK) en Wichita.',
        categoriaExpediente: 'Zona Ciega, Atención y Crónica Negra',
        resumenExpediente: 'Ceguera por desatención, visión en túnel, maniobras de señuelo y el expediente criminal de Dennis Rader (BTK) en Wichita, junto a sus espejos en la literatura y el cine.',
        fechaEstreno: '2026-12-02T21:00:00+01:00',
        duracion: '',
        portada: 'portada-cap4.jpg',
        ivooxUrl: 'https://go.ivoox.com/sq/3253800',
        spotifyUrl: 'https://open.spotify.com/show/0glqiLXPCzLO9HqSoz14Kx?si=0c21705f3d594815',
        expedienteUrl: 'expediente-04.html',
        voces: 'Serafín'
    },
    {
        codigo: 'EP-05',
        expediente: 'EXP-05',
        etiqueta: 'CAPÍTULO 5',
        temporada: 'Temporada 1',
        titulo: 'En el Desván, Huéspedes en la Oscuridad y el Caso de Theodore Coneys',
        sinopsis: 'El fenómeno del phrogging y la invasión de la intimidad, desde «Entre Tabiques» hasta el caso real de Theodore Coneys en Denver.',
        categoriaExpediente: 'En el Desván, Phrogging y Crónica Negra',
        resumenExpediente: 'Criminología del phrogging, invasión del territorio doméstico, la dramatización de «Entre Tabiques» y el escalofriante caso real de Theodore Coneys en Denver (1941–1942).',
        fechaEstreno: '2026-12-09T21:00:00+01:00',
        duracion: '',
        portada: 'portada-cap5.jpg',
        ivooxUrl: 'https://go.ivoox.com/sq/3253800',
        spotifyUrl: 'https://open.spotify.com/show/0glqiLXPCzLO9HqSoz14Kx?si=0c21705f3d594815',
        expedienteUrl: 'expediente-05.html',
        voces: 'Serafín'
    },
    {
        codigo: 'EP-06',
        expediente: 'EXP-06',
        etiqueta: 'CAPÍTULO 6',
        temporada: 'Temporada 1',
        titulo: 'El Doble, Fracturas de la Identidad y el Caso de Madame M.',
        sinopsis: '¿Hasta qué punto podemos confiar en nuestros propios ojos y en el reconocimiento de quienes amamos? En este capítulo de El Peregrino de la Medianoche, exploramos el síndrome de Capgras, la autoscopia especular y el horror a la suplantación, desde la inquietante dramatización de «El Reflejo Ajeno» hasta el caso clínico fundacional de Madame M. en el París de 1923.',
        categoriaExpediente: 'Neuropsiquiatría de la Identidad y Óptica Perceptiva',
        resumenExpediente: 'Síndrome de Capgras, autoscopia especular, el efecto Troxler, la dramatización de «El Reflejo Ajeno» y el caso clínico fundacional de Madame M. en París (1923).',
        fechaEstreno: '2026-12-16T21:00:00+01:00',
        duracion: '30 min',
        portada: 'portada-cap6.jpg',
        ivooxUrl: 'https://go.ivoox.com/sq/3253800',
        spotifyUrl: 'https://open.spotify.com/show/0glqiLXPCzLO9HqSoz14Kx?si=0c21705f3d594815',
        expedienteUrl: 'expediente-06.html',
        voces: 'Serafín'
    },
    {
        codigo: 'ESP-NAV',
        expediente: 'EXP-NAV',
        etiqueta: 'ESPECIAL DE NAVIDAD',
        temporada: 'Temporada 1',
        titulo: 'El Diezmo de la Nieve, Folclore Pagano y el Caso de la Familia Mumma',
        sinopsis: 'Una aldea aislada por el invierno, el folclore pagano del solsticio y la culpa ritual que exige un precio: el Especial de Navidad desciende desde el relato «El Diezmo de la Nieve» hasta el caso real de la familia Mumma.',
        categoriaExpediente: 'Aislamiento Invernal, Folclore Pagano y Culpa Ritual',
        resumenExpediente: 'Mecánica del aislamiento invernal, fisiología del miedo, antropología del solsticio y psicología de la culpa ritual, con casos documentados como el de la familia Mumma en Ringtown (1934).',
        fechaEstreno: '2026-12-24T21:00:00+01:00',
        duracion: '33 min',
        portada: 'portada-capespecial1.jpg',
        ivooxUrl: 'https://go.ivoox.com/sq/3253800',
        spotifyUrl: 'https://open.spotify.com/show/0glqiLXPCzLO9HqSoz14Kx?si=0c21705f3d594815',
        expedienteUrl: 'expediente-navidad.html',
        voces: 'Serafín'
    },
    {
        codigo: 'EP-07',
        expediente: 'EXP-07',
        etiqueta: 'CAPÍTULO 7',
        temporada: 'Temporada 1',
        titulo: 'La Parálisis ante el Peligro, el Miedo Insuperable y el Caso de Kitty Genovese',
        sinopsis: 'Un autobús nocturno, una amenaza a pocos metros y un cuerpo que se niega a responder: el capítulo desciende desde la parálisis ante el peligro hasta el caso real de Kitty Genovese y el silencio de quienes miraron desde las ventanas.',
        categoriaExpediente: 'Psicología del Bloqueo, Miedo Insuperable y Crónica Negra',
        resumenExpediente: 'Respuesta de congelación, miedo insuperable y efecto espectador: por qué un testigo puede quedarse inmóvil ante el horror, con el caso de Kitty Genovese (Queens, 1964) como expediente central.',
        fechaEstreno: '2027-01-13T21:00:00+01:00',
        duracion: '33 min',
        portada: 'portada-cap7.jpg',
        ivooxUrl: 'https://go.ivoox.com/sq/3253800',
        spotifyUrl: 'https://open.spotify.com/show/0glqiLXPCzLO9HqSoz14Kx?si=0c21705f3d594815',
        expedienteUrl: 'expediente-07.html',
        voces: 'Serafín'
    },
    {
        codigo: 'EP-08',
        expediente: 'EXP-08',
        etiqueta: 'CAPÍTULO 8',
        temporada: 'Temporada 1',
        titulo: 'Vigilia Ciega, el Abismo del Insomnio y el Maratón de Peter Tripp',
        sinopsis: 'Dos investigadores sin referencias temporales fuerzan la vigilia hasta que la percepción empieza a fallar: «Vigilia Ciega» desciende hasta el maratón real de Peter Tripp, 201 horas sin dormir en Times Square.',
        categoriaExpediente: 'Neurobiología del Sueño y Psicosis por Vigilia',
        resumenExpediente: 'Privación extrema de sueño, sistema glinfático, microsueños y delirio vigil, con el caso documentado de Peter Tripp y sus 201 horas despierto en 1959.',
        fechaEstreno: '2027-01-20T21:00:00+01:00',
        duracion: '',
        portada: 'portada-cap8.jpg',
        ivooxUrl: 'https://go.ivoox.com/sq/3253800',
        spotifyUrl: 'https://open.spotify.com/show/0glqiLXPCzLO9HqSoz14Kx?si=0c21705f3d594815',
        expedienteUrl: 'expediente-08.html',
        voces: 'Serafín'
    },
    {
        codigo: 'EP-09A',
        expediente: 'EXP-09A',
        etiqueta: 'CAPÍTULO 9 · PRIMERA PARTE',
        temporada: 'Temporada 1',
        titulo: 'Culpa Heredada, Sombras del Pasado y Doce Sonrisas',
        sinopsis: 'Joan vuelve una noche de lluvia a la casa familiar de Berges, cerrada desde su infancia, y una llamada de su hermana convierte el regreso en una vigilia: algo golpea en la oscuridad y el pasado que creía enterrado empieza a reclamar su sitio.',
        categoriaExpediente: 'Memoria Familiar, Culpa Heredada y Terror de Intrusión',
        resumenExpediente: 'Primera parte del expediente: culpa heredada, secretos familiares y el relato «Doce sonrisas», con la explicación y el caso real reservados para la segunda entrega.',
        fechaEstreno: '2027-01-27T21:00:00+01:00',
        duracion: '',
        portada: 'portada-cap9.jpg',
        ivooxUrl: 'https://go.ivoox.com/sq/3253800',
        spotifyUrl: 'https://open.spotify.com/show/0glqiLXPCzLO9HqSoz14Kx?si=0c21705f3d594815',
        expedienteUrl: 'expediente-09a.html',
        voces: 'Serafín'
    },
    {
        codigo: 'EP-09B',
        expediente: 'EXP-09B',
        etiqueta: 'CAPÍTULO 9 · SEGUNDA PARTE',
        temporada: 'Temporada 1',
        titulo: 'Culpa Heredada, Sombras del Pasado y Doce Sonrisas',
        sinopsis: 'Joan sigue atrapado en la casa de Berges mientras Ainoa busca ayuda y los recortes guardados por su madre empiezan a contar la historia que la familia nunca les contó: la segunda parte de «Doce sonrisas» pregunta si la culpa se hereda o se aprende a cargar.',
        categoriaExpediente: 'Culpa Heredada, Estigma Familiar y Casos Reales',
        resumenExpediente: 'Segunda parte del expediente: cierre del relato «Doce sonrisas», explicación sobre genética, ambiente y estigma, y casos reales de hijos que crecieron bajo la sombra de un asesino.',
        fechaEstreno: '2027-02-03T21:00:00+01:00',
        duracion: '',
        portada: 'portada-cap9.2.jpg',
        ivooxUrl: 'https://go.ivoox.com/sq/3253800',
        spotifyUrl: 'https://open.spotify.com/show/0glqiLXPCzLO9HqSoz14Kx?si=0c21705f3d594815',
        expedienteUrl: 'expediente-09b.html',
        voces: 'Serafín'
    },
    {
        codigo: 'EP-10',
        expediente: 'EXP-10',
        etiqueta: 'CAPÍTULO 10',
        temporada: 'Temporada 1',
        titulo: 'El Espejo del Otro, Ecos de una Obsesión y los Casos de Margaret Mary Ray y John Hinckley Jr.',
        sinopsis: 'Clara, correctora en la editorial Alba Negra, prepara una cena de San Valentín convencida de que tres años de silencios, miradas y notas sin remitente forman un romance secreto; cuando Daniel llama a su puerta a las nueve, la historia que ha construido empieza a exigirle una respuesta.',
        categoriaExpediente: 'Erotomanía, Obsesión y Casos Reales',
        resumenExpediente: 'Expediente del capítulo 10: el relato «La carta sin remitente», la explicación de la erotomanía o síndrome de Clérambault y los casos reales de Margaret Mary Ray y John Hinckley Jr.',
        fechaEstreno: '2027-02-10T21:00:00+01:00',
        duracion: '',
        portada: 'portada-cap10.jpg',
        ivooxUrl: 'https://go.ivoox.com/sq/3253800',
        spotifyUrl: 'https://open.spotify.com/show/0glqiLXPCzLO9HqSoz14Kx?si=0c21705f3d594815',
        expedienteUrl: 'expediente-10.html',
        voces: 'Serafín'
    },
    {
        codigo: 'EP-11',
        expediente: 'EXP-11',
        etiqueta: 'CAPÍTULO 11',
        temporada: 'Temporada 1',
        titulo: 'El Expreso de Medianoche, los Evaporados y el Caso de Hannah Upp',
        sinopsis: 'En el final de temporada, el Peregrino invita al nocturno a subir a un tren sin línea ni destino, entre pasajeros que han borrado su nombre, para preguntarse qué queda de una persona cuando decide —o su mente decide por ella— desaparecer.',
        categoriaExpediente: 'Evaporados, Fuga Disociativa y Final de Temporada',
        resumenExpediente: 'Expediente final de la temporada: el viaje en el Expreso de Medianoche, la explicación de los jōhatsu y la fuga disociativa, y el caso real de Hannah Upp, la mujer que desapareció tres veces.',
        fechaEstreno: '2027-02-17T21:00:00+01:00',
        duracion: '',
        portada: 'portada-cap11.jpg',
        ivooxUrl: 'https://go.ivoox.com/sq/3253800',
        spotifyUrl: 'https://open.spotify.com/show/0glqiLXPCzLO9HqSoz14Kx?si=0c21705f3d594815',
        expedienteUrl: 'expediente-11.html',
        voces: 'Serafín'
    }
];

/* =====================================================================
 *  Ayudantes que usan index.html, episodios.html y expedientes.html.
 *  No hace falta tocarlos para publicar un capítulo.
 * ===================================================================== */

window.PEREGRINO = (function () {
    var episodios = window.PEREGRINO_EPISODIOS;

    function escaparHTML(texto) {
        return String(texto == null ? '' : texto)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    }

    function fechaDe(episodio) {
        return new Date(episodio.fechaEstreno);
    }

    function estaPublicado(episodio, ahora) {
        ahora = ahora || new Date();
        return Boolean(episodio.titulo && episodio.titulo.trim()) && fechaDe(episodio) <= ahora;
    }

    function publicados(ahora) {
        return episodios
            .filter(function (ep) { return estaPublicado(ep, ahora); })
            .sort(function (a, b) { return fechaDe(b) - fechaDe(a); });
    }

    function proximos(ahora) {
        return episodios
            .filter(function (ep) { return !estaPublicado(ep, ahora); })
            .sort(function (a, b) { return fechaDe(a) - fechaDe(b); });
    }

    function ultimoPublicado(ahora) {
        var lista = publicados(ahora);
        return lista.length ? lista[0] : null;
    }

    function siguienteEstreno(ahora) {
        ahora = ahora || new Date();
        var futuros = proximos(ahora).filter(function (ep) { return fechaDe(ep) > ahora; });
        return futuros.length ? futuros[0] : null;
    }

    function capitalizar(texto) {
        return texto ? texto.charAt(0).toUpperCase() + texto.slice(1) : texto;
    }

    /* «24 de diciembre de 2026» */
    function formatearFecha(fechaISO) {
        return new Intl.DateTimeFormat('es-ES', {
            day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Europe/Madrid'
        }).format(new Date(fechaISO));
    }

    /* «24 dic 2026» */
    function formatearFechaCorta(fechaISO) {
        return new Intl.DateTimeFormat('es-ES', {
            day: '2-digit', month: 'short', year: 'numeric', timeZone: 'Europe/Madrid'
        }).format(new Date(fechaISO)).replace(/\./g, '');
    }

    /* «Jue, 24 dic 2026» */
    function formatearFechaConDia(fechaISO) {
        var texto = new Intl.DateTimeFormat('es-ES', {
            weekday: 'short', day: 'numeric', month: 'short', year: 'numeric', timeZone: 'Europe/Madrid'
        }).format(new Date(fechaISO)).replace(/\./g, '');
        return capitalizar(texto);
    }

    return {
        episodios: episodios,
        escaparHTML: escaparHTML,
        estaPublicado: estaPublicado,
        publicados: publicados,
        proximos: proximos,
        ultimoPublicado: ultimoPublicado,
        siguienteEstreno: siguienteEstreno,
        formatearFecha: formatearFecha,
        formatearFechaCorta: formatearFechaCorta,
        formatearFechaConDia: formatearFechaConDia
    };
})();
