import React from 'react';
import './styles.css';
import storyImage from '../assets/images/sobre-nosotros.png';

import coffeeFarmImage from '../assets/images/finca.png';

const SobreNosotros = () => {
    return (
        <div className="sobre-nosotros-container">
            <header className="sobre-nosotros-header">
                <h1>Sobre Nosotros</h1>
                <p>Descubre la historia de Tierra de Café, un café hecho con amor y tradición en cada grano.</p>
            </header>

            <section className="historia">
                <div className="historia-texto">
                    <h2>Nuestra Historia</h2>
                    <p>
                        En Tierra de Café, cada taza cuenta una historia de trabajo, tradición y dedicación.
                        Nuestro café proviene de la región del Cauca, donde se cultiva en las montañas de Vereda Los Robles,
                        una tierra rica en historia y en sabor. Nos enorgullece ofrecer un café de calidad, cultivado por
                        manos que han superado desafíos y que hoy se han unido para llevar lo mejor de nuestra tierra al mundo.
                    </p>
                </div>
                <div className="historia-imagen">
                    <img src={storyImage} alt="Nuestra historia" />
                </div>
            </section>

            <section className="finca">
                <div className="finca-imagen">
                    <img src={coffeeFarmImage} alt="Finca de café" />
                </div>
                <div className="finca-texto">
                    <h2>Nuestra Finca</h2>
                    <p>
                        La finca donde cultivamos nuestro café es un lugar lleno de vida, rodeado de naturaleza y paz.
                        Aquí, los cafetales crecen con el cuidado de las comunidades locales, quienes, a través de años
                        de experiencia, cultivan granos que nos han llevado a obtener uno de los cafés más exclusivos del país.
                        Nuestra finca es el corazón de Tierra de Café, y te invitamos a conocerla y ser parte de nuestra historia.
                    </p>
                </div>
            </section>
        </div>
    );
};

export default SobreNosotros;
