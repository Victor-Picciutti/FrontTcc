import React from 'react';
import './HeroSection.css'; // CSS para o estilo Dark Impactante

// Simulação de um componente animado (usando classes CSS para o efeito)
const AnimatedDiv = ({ children, className }) => {
    // Em um projeto real, usaríamos Framer Motion ou React Spring aqui
    return <div className={`animate-on-load ${className}`}>{children}</div>;
};

const HeroSection = () => {
    return (
        <section className="hero-section" id="inicio">
            <div className="hero-container">
                
                {/* COLUNA 1: ILUSTRAÇÃO E LOGO */}
                <AnimatedDiv className="hero-visuals">
                    <div className="logo-area">
                        {/* A imagem do ornitorrinco que você enviou */}
                        <img src="img/logo-inicio.png" alt="Mascote EstudeX" className="mascot-image" />
                        <h1 className="logo-title">Estude<span className="X">X</span></h1>
                    </div>
                </AnimatedDiv>

                {/* COLUNA 2: CONTEÚDO E BOTÕES */}
                <AnimatedDiv className="hero-content">
                    <h2 className="hero-title">
                        Sua <span className="highlight">Plataforma de Estudos</span> Personalizados
                    </h2>
                    <p className="hero-message">
                        Oferecemos planejamento e organização estratégicos para otimizar seus estudos, garantindo mais eficiência e melhores resultados.
                    </p>
                    
                    {/* Lista de Navegação (que estava desalinhada) */}
                    <ul className="hero-nav-list">
                        <li><a href="#inicio">Início</a></li>
                        <li><a href="#quemsomos">Quem somos?</a></li>
                        <li><a href="#avaliacoes">Avaliações</a></li>
                    </ul>

                    <div className="hero-actions">
                        <button className="btn-login">Login</button>
                        <button className="btn-signup">Cadastre-se</button>
                    </div>
                </AnimatedDiv>
            </div>
        </section>
    );
};

export default HeroSection;
