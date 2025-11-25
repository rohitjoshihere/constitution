'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function ConstitutionBook() {
    const flipbookRef = useRef(null);
    const containerRef = useRef(null);
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(14);
    const [isClient, setIsClient] = useState(false);
    const [isLoading, setIsLoading] = useState(true);
    const [showControls, setShowControls] = useState(true);
    const hammerRef = useRef(null);

    useEffect(() => {
        setIsClient(true);
    }, []);

    useEffect(() => {
        if (!isClient || !flipbookRef.current) return;

        let turnInstance = null;
        let hammer = null;

        const loadScripts = async () => {
            try {
                // Load jQuery (using 2.2.4 for better compatibility with Turn.js)
                if (!window.jQuery) {
                    const jqueryScript = document.createElement('script');
                    jqueryScript.src = 'https://code.jquery.com/jquery-2.2.4.min.js';
                    jqueryScript.async = true;
                    document.body.appendChild(jqueryScript);

                    await new Promise((resolve) => {
                        jqueryScript.onload = resolve;
                    });
                }

                // Load Turn.js
                if (!window.$ || !window.$.fn.turn) {
                    const turnScript = document.createElement('script');
                    turnScript.src = 'https://cdnjs.cloudflare.com/ajax/libs/turn.js/3/turn.min.js';
                    turnScript.async = true;
                    document.body.appendChild(turnScript);

                    await new Promise((resolve) => {
                        turnScript.onload = resolve;
                    });
                }

                // Load Hammer.js
                if (!window.Hammer) {
                    const hammerScript = document.createElement('script');
                    hammerScript.src = 'https://cdnjs.cloudflare.com/ajax/libs/hammer.js/2.0.8/hammer.min.js';
                    hammerScript.async = true;
                    document.body.appendChild(hammerScript);

                    await new Promise((resolve) => {
                        hammerScript.onload = resolve;
                    });
                }

                // Initialize Turn.js
                const $ = window.jQuery;
                const $flipbook = $(flipbookRef.current);

                $flipbook.turn({
                    width: 900,
                    height: 600,
                    autoCenter: true,
                    elevation: 50,
                    gradients: true,
                    duration: 800,
                    acceleration: true,
                    display: 'single',
                    page: 1,
                    when: {
                        turning: function (event, page, view) {
                            setCurrentPage(page);

                            // Switch to double page view after first page
                            const totalPages = $flipbook.turn('pages');
                            if (page > 1 && page < totalPages) {
                                if ($flipbook.turn('display') !== 'double') {
                                    $flipbook.turn('display', 'double');
                                }
                            }
                        },
                        turned: function (event, page, view) {
                            setCurrentPage(page);
                        },
                        start: function (event, pageObject, corner) {
                            setShowControls(false);
                        },
                        end: function (event, pageObject) {
                            setShowControls(true);
                        }
                    }
                });

                turnInstance = $flipbook;
                setTotalPages($flipbook.turn('pages'));

                // Responsive handling
                const resizeBook = () => {
                    const windowWidth = $(window).width();
                    let bookWidth, bookHeight;

                    if (windowWidth <= 640) {
                        bookWidth = Math.min(500, windowWidth - 40);
                        bookHeight = bookWidth * 1.33;
                    } else if (windowWidth <= 768) {
                        bookWidth = 600;
                        bookHeight = 800;
                    } else if (windowWidth <= 1024) {
                        bookWidth = 700;
                        bookHeight = 467;
                    } else {
                        bookWidth = 900;
                        bookHeight = 600;
                    }

                    $flipbook.turn('size', bookWidth, bookHeight);
                };

                $(window).on('resize', function () {
                    clearTimeout(window.resizeTimer);
                    window.resizeTimer = setTimeout(resizeBook, 250);
                });

                resizeBook();

                // Initialize Hammer.js for gesture controls
                if (window.Hammer && containerRef.current) {
                    hammer = new window.Hammer(containerRef.current);
                    hammerRef.current = hammer;

                    // Swipe gestures
                    hammer.on('swipeleft', () => {
                        $flipbook.turn('next');
                    });

                    hammer.on('swiperight', () => {
                        $flipbook.turn('previous');
                    });

                    // Tap to toggle controls
                    hammer.on('tap', (e) => {
                        // Only toggle if not tapping on a button
                        if (!e.target.closest('button')) {
                            setShowControls(prev => !prev);
                        }
                    });

                    // Pinch to zoom (optional enhancement)
                    hammer.get('pinch').set({ enable: true });
                    let currentScale = 1;

                    hammer.on('pinchstart', () => {
                        currentScale = 1;
                    });

                    hammer.on('pinchmove', (e) => {
                        const scale = Math.max(0.8, Math.min(currentScale * e.scale, 2));
                        if (flipbookRef.current) {
                            flipbookRef.current.style.transform = `scale(${scale})`;
                        }
                    });

                    hammer.on('pinchend', () => {
                        if (flipbookRef.current) {
                            flipbookRef.current.style.transform = 'scale(1)';
                            flipbookRef.current.style.transition = 'transform 0.3s ease';
                            setTimeout(() => {
                                if (flipbookRef.current) {
                                    flipbookRef.current.style.transition = '';
                                }
                            }, 300);
                        }
                    });
                }

                setIsLoading(false);
            } catch (error) {
                console.error('Error loading scripts:', error);
                setIsLoading(false);
            }
        };

        loadScripts();

        return () => {
            if (turnInstance) {
                try {
                    turnInstance.turn('destroy');
                } catch (e) {
                    console.error('Error destroying turn instance:', e);
                }
            }
            if (hammer) {
                hammer.destroy();
            }
        };
    }, [isClient]);

    const handlePrevious = () => {
        if (window.jQuery && flipbookRef.current) {
            window.jQuery(flipbookRef.current).turn('previous');
        }
    };

    const handleNext = () => {
        if (window.jQuery && flipbookRef.current) {
            window.jQuery(flipbookRef.current).turn('next');
        }
    };

    const handleGoToPage = (page) => {
        if (window.jQuery && flipbookRef.current) {
            window.jQuery(flipbookRef.current).turn('page', page);
        }
    };

    // Keyboard navigation
    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.keyCode === 37) {
                handlePrevious();
            } else if (e.keyCode === 39) {
                handleNext();
            } else if (e.keyCode === 36) {
                handleGoToPage(1);
            } else if (e.keyCode === 35) {
                handleGoToPage(totalPages);
            }
        };

        document.addEventListener('keydown', handleKeyDown);
        return () => document.removeEventListener('keydown', handleKeyDown);
    }, [totalPages]);

    if (!isClient) {
        return (
            <div className="loading-screen">
                <div className="loader"></div>
            </div>
        );
    }

    return (
        <div className="constitution-container">
            {/* Animated Background */}
            <div className="animated-bg">
                <div className="gradient-orb orb-1"></div>
                <div className="gradient-orb orb-2"></div>
                <div className="gradient-orb orb-3"></div>
            </div>

            {/* Header */}
            <motion.header
                className="book-header"
                initial={{ opacity: 0, y: -50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
            >
                <h1 className="main-title">The Constitution of India</h1>
                <p className="subtitle">Interactive Edition with Gesture Navigation</p>
            </motion.header>

            {/* Book Container */}
            <div ref={containerRef} className="book-wrapper">
                {isLoading && (
                    <div className="book-loader">
                        <div className="spinner"></div>
                        <p>Loading your book...</p>
                    </div>
                )}

                <div ref={flipbookRef} className="flipbook">
                    {/* Cover Page */}
                    <div className="page cover-page">
                        <div className="page-content">
                            <div className="cover-content">
                                <img src="/images/ashoka_chakra_emblem_1764062297979.png" alt="Ashoka Chakra" className="cover-emblem" />
                                <h1 className="cover-title">The Constitution<br />of India</h1>
                                <div className="cover-subtitle">संविधान</div>
                                <div className="cover-dates">
                                    <p>Adopted: 26 November 1949</p>
                                    <p>Came into force: 26 January 1950</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Page 2-3: Preamble */}
                    <div className="page">
                        <div className="page-content">
                            <h2 className="page-title">The Preamble</h2>
                            <div className="page-text">
                                <p className="preamble-text">
                                    <span className="drop-cap">W</span>E, THE PEOPLE OF INDIA, having solemnly resolved to constitute India into a <strong>SOVEREIGN SOCIALIST SECULAR DEMOCRATIC REPUBLIC</strong> and to secure to all its citizens:
                                </p>
                                <ul className="preamble-list">
                                    <li><strong>JUSTICE</strong>, social, economic and political;</li>
                                    <li><strong>LIBERTY</strong> of thought, expression, belief, faith and worship;</li>
                                </ul>
                            </div>
                            <div className="page-number">2</div>
                        </div>
                    </div>

                    <div className="page">
                        <div className="page-content">
                            <div className="page-text">
                                <ul className="preamble-list">
                                    <li><strong>EQUALITY</strong> of status and of opportunity;</li>
                                </ul>
                                <p className="preamble-text">
                                    and to promote among them all
                                </p>
                                <ul className="preamble-list">
                                    <li><strong>FRATERNITY</strong> assuring the dignity of the individual and the unity and integrity of the Nation;</li>
                                </ul>
                                <p className="preamble-text">
                                    IN OUR CONSTITUENT ASSEMBLY this twenty-sixth day of November, 1949, do HEREBY ADOPT, ENACT AND GIVE TO OURSELVES THIS CONSTITUTION.
                                </p>
                                <img src="/images/indian_flag_constitution_1764062261585.png" alt="Indian Flag" className="page-image" />
                            </div>
                            <div className="page-number">3</div>
                        </div>
                    </div>

                    {/* Page 4-5: Fundamental Rights */}
                    <div className="page">
                        <div className="page-content">
                            <h2 className="page-title">Part III<br />Fundamental Rights</h2>
                            <div className="article-section">
                                <h3 className="article-number">Article 14</h3>
                                <h4 className="article-title">Equality Before Law</h4>
                                <p className="article-text">
                                    The State shall not deny to any person equality before the law or the equal protection of the laws within the territory of India.
                                </p>
                                <p className="article-explanation">
                                    This fundamental right ensures that all citizens are treated equally by the law, regardless of their birth, religion, race, caste, sex or place of birth.
                                </p>
                            </div>
                            <div className="page-number">4</div>
                        </div>
                    </div>

                    <div className="page">
                        <div className="page-content">
                            <img src="/images/justice_scales_india_1764062343041.png" alt="Justice Scales" className="page-image-large" />
                            <div className="article-section">
                                <h3 className="article-number">Article 19</h3>
                                <h4 className="article-title">Protection of Freedom of Speech</h4>
                                <p className="article-text">
                                    All citizens shall have the right to freedom of speech and expression, to assemble peaceably, to form associations, to move freely throughout India, and to practice any profession.
                                </p>
                            </div>
                            <div className="page-number">5</div>
                        </div>
                    </div>

                    {/* Page 6-7: More Rights */}
                    <div className="page">
                        <div className="page-content">
                            <div className="article-section">
                                <h3 className="article-number">Article 21</h3>
                                <h4 className="article-title">Protection of Life and Personal Liberty</h4>
                                <p className="article-text">
                                    No person shall be deprived of his life or personal liberty except according to procedure established by law.
                                </p>
                                <p className="article-explanation">
                                    This is one of the most fundamental rights, ensuring that every person has the right to live with human dignity. It forms the foundation of all other rights and freedoms guaranteed by the Constitution.
                                </p>
                            </div>
                            <div className="page-number">6</div>
                        </div>
                    </div>

                    <div className="page">
                        <div className="page-content">
                            <h2 className="page-title">Part IV<br />Directive Principles</h2>
                            <div className="article-section">
                                <h3 className="article-number">Article 38</h3>
                                <h4 className="article-title">State to Secure a Social Order</h4>
                                <p className="article-text">
                                    The State shall strive to promote the welfare of the people by securing and protecting as effectively as it may a social order in which justice, social, economic and political, shall inform all the institutions of the national life.
                                </p>
                            </div>
                            <div className="page-number">7</div>
                        </div>
                    </div>

                    {/* Page 8-9: Fundamental Duties */}
                    <div className="page">
                        <div className="page-content">
                            <div className="article-section">
                                <h3 className="article-number">Article 39</h3>
                                <h4 className="article-title">Certain Principles of Policy</h4>
                                <p className="article-text">
                                    The State shall direct its policy towards securing that citizens, men and women equally, have the right to an adequate means of livelihood and that the ownership and control of material resources are distributed to best serve the common good.
                                </p>
                            </div>
                            <div className="page-number">8</div>
                        </div>
                    </div>

                    <div className="page">
                        <div className="page-content">
                            <h2 className="page-title">Part IVA<br />Fundamental Duties</h2>
                            <div className="article-section">
                                <h3 className="article-number">Article 51A</h3>
                                <p className="article-text">
                                    It shall be the duty of every citizen of India to:
                                </p>
                                <ul className="duties-list">
                                    <li>Abide by the Constitution and respect its ideals</li>
                                    <li>Cherish and follow the noble ideals of our freedom struggle</li>
                                    <li>Uphold and protect the sovereignty and integrity of India</li>
                                    <li>Defend the country when called upon</li>
                                </ul>
                            </div>
                            <div className="page-number">9</div>
                        </div>
                    </div>

                    {/* Page 10-11: The Architect */}
                    <div className="page">
                        <div className="page-content">
                            <h2 className="page-title">The Architect of<br />the Constitution</h2>
                            <img src="/images/ambedkar_portrait_1764062280836.png" alt="Dr. B.R. Ambedkar" className="page-image-portrait" />
                            <div className="page-number">10</div>
                        </div>
                    </div>

                    <div className="page">
                        <div className="page-content">
                            <div className="biography-text">
                                <h3>Dr. Bhimrao Ramji Ambedkar</h3>
                                <p className="bio-dates">(1891-1956)</p>
                                <p>
                                    Dr. B.R. Ambedkar was the principal architect of the Indian Constitution and the chairman of the drafting committee. A jurist, economist, politician and social reformer, he fought against social discrimination and supported the rights of women and laborers.
                                </p>
                                <p>
                                    Under his leadership, the Constituent Assembly crafted the world&apos;s longest written constitution, which came into effect on January 26, 1950.
                                </p>
                                <blockquote>
                                    &quot;I measure the progress of a community by the degree of progress which women have achieved.&quot;
                                </blockquote>
                            </div>
                            <div className="page-number">11</div>
                        </div>
                    </div>

                    {/* Page 12-13: Back Matter */}
                    <div className="page">
                        <div className="page-content">
                            <h2 className="page-title">The Making</h2>
                            <img src="/images/constitution_signing_ceremony_1764062321291.png" alt="Constitution Signing" className="page-image-large" />
                            <p className="caption">The Constituent Assembly of India, 1949</p>
                            <div className="page-number">12</div>
                        </div>
                    </div>

                    <div className="page">
                        <div className="page-content">
                            <div className="stats-section">
                                <h3>Constitution Facts</h3>
                                <div className="fact-item">
                                    <span className="fact-number">2 years, 11 months, 18 days</span>
                                    <span className="fact-label">Time taken to draft</span>
                                </div>
                                <div className="fact-item">
                                    <span className="fact-number">448 Articles</span>
                                    <span className="fact-label">In 25 parts</span>
                                </div>
                                <div className="fact-item">
                                    <span className="fact-number">12 Schedules</span>
                                    <span className="fact-label">Lists and tables</span>
                                </div>
                                <div className="fact-item">
                                    <span className="fact-number">100+ Amendments</span>
                                    <span className="fact-label">Since 1950</span>
                                </div>
                                <p className="final-quote">
                                    &quot;We must hold together, and all of us have to give way a little, give and take is the essence of it.&quot;
                                    <br /><em>— Dr. B.R. Ambedkar</em>
                                </p>
                            </div>
                            <div className="page-number">13</div>
                        </div>
                    </div>

                    {/* Back Cover */}
                    <div className="page back-cover">
                        <div className="page-content">
                            <div className="back-cover-content">
                                <img src="/images/ashoka_chakra_emblem_1764062297979.png" alt="Ashoka Chakra" className="back-emblem" />
                                <p className="back-text">JAI HIND</p>
                                <p className="back-tagline">The Constitution of India<br />Interactive Edition</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Enhanced Navigation Controls */}
            <AnimatePresence>
                {showControls && (
                    <motion.div
                        className="controls"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 20 }}
                        transition={{ duration: 0.3 }}
                    >
                        <button
                            onClick={handlePrevious}
                            className="nav-button nav-prev"
                            disabled={currentPage === 1}
                        >
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                                <path d="M15 18L9 12L15 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                            <span>Previous</span>
                        </button>

                        <div className="page-info">
                            <span className="current-page">{currentPage}</span>
                            <span className="separator">/</span>
                            <span className="total-pages">{totalPages}</span>
                        </div>

                        <button
                            onClick={handleNext}
                            className="nav-button nav-next"
                            disabled={currentPage === totalPages}
                        >
                            <span>Next</span>
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                                <path d="M9 18L15 12L9 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        </button>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Gesture Hints */}
            <motion.div
                className="gesture-hints"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1, duration: 1 }}
            >
                <div className="hint">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                        <path d="M9 18l6-6-6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    <span>Swipe to turn pages</span>
                </div>
                <div className="hint">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                        <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="2" />
                        <circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="2" />
                    </svg>
                    <span>Tap to toggle controls</span>
                </div>
            </motion.div>
        </div>
    );
}
