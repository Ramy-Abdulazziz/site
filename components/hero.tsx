import ArabicDisplay from "@/components/arabic-display";

const ledeLead = "Software engineer currently building high performance Go and gRPC services.";
const ledeRest =
    "I work on distributed services, machine learning, full stack applications, and more.";

function Lede() {
    return (
        <p className="lede">
            <strong>{ledeLead}</strong> {ledeRest}
        </p>
    );
}

function Facts() {
    return (
        <div className="facts">
            <div>
                <p className="fact-label">Now</p>
                <p className="fact-value">SDE, Optimum · NYC</p>
            </div>
            <div>
                <p className="fact-label">Study</p>
                <p className="fact-value">
                    B.S. Computer Science, Electrical Engineering · Stony Brook
                    &apos;24
                </p>
            </div>
        </div>
    );
}

export default function Hero() {
    return (
        <section className="hero" aria-label="Introduction">
            <div className="page-frame">
                <div className="hero-stage">
                    <div className="hero-hairlines" aria-hidden="true">
                        {Array.from({ length: 13 }, (_, index) => (
                            <span
                                key={index}
                                style={{ left: `${(index / 12) * 100}%` }}
                            />
                        ))}
                    </div>

                    <div className="hero-desktop">
                        <div className="name-row">
                            <div className="hero-copy">
                                <h1 className="latin-name">
                                    <span className="satr" aria-hidden="true" />
                                    Ramy Abdulazziz
                                </h1>
                                <div className="lede-block">
                                    <Lede />
                                    <div className="hero-cta">
                                        <a
                                            className="hero-btn hero-btn-fill"
                                            href="/resume"
                                        >
                                            résumé
                                        </a>
                                        <a
                                            className="hero-email"
                                            href="mailto:abdulazziz.ramy@gmail.com"
                                        >
                                            email
                                        </a>
                                    </div>
                                </div>
                            </div>
                            <div className="display-col">
                                <ArabicDisplay />
                                <p className="arabic-full" lang="ar" dir="rtl">
                                    رامي عبدالعزيز
                                </p>
                            </div>
                        </div>
                        <Facts />
                    </div>

                    <div className="hero-mobile">
                        <div className="mobile-display-row">
                            <ArabicDisplay />
                            <span className="mobile-satr" aria-hidden="true" />
                        </div>
                        <h1 className="latin-name latin-name-mobile">
                            <span>Ramy</span>
                            <span>Abdulazziz</span>
                        </h1>
                        <p className="arabic-full mobile-arabic" lang="ar" dir="rtl">
                            رامي عبدالعزيز
                        </p>
                        <Lede />
                        <div className="hero-actions">
                            <a className="hero-btn hero-btn-fill" href="/resume">
                                résumé ↗
                            </a>
                            <a
                                className="hero-btn"
                                href="mailto:abdulazziz.ramy@gmail.com"
                            >
                                email
                            </a>
                            <a
                                className="hero-btn"
                                href="https://github.com/ramy-abdulazziz"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                github
                            </a>
                            <a
                                className="hero-btn"
                                href="https://linkedin.com/in/ramyabdulazziz"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                linkedin
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
