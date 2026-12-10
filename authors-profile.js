/* ========================================================
   CHESS VAULT — POPULAR AUTHOR PROFILE DIALOG (authors-profile.js)
   Champion-style modal for authors with >= 2 books in the DB
   ======================================================== */
(function () {
    'use strict';

    let activeDialog = null;
    let currentAuthorId = null;
    window._pendingAuthorProfileReturn = null;

    function apmEsc(str) {
        if (!str) return '';
        return String(str)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;');
    }

    function apmT(key, fallback, vars = null) {
        if (window.i18n && typeof window.i18n.t === 'function') {
            const v = window.i18n.t(key, vars);
            if (v && v !== key) return v;
        }
        return fallback;
    }

    function getFlagMarkup(flagVal, countryName) {
        if (!flagVal) return '';
        if (flagVal.includes('/') || flagVal.endsWith('.svg') || flagVal.endsWith('.png')) {
            return `<img src="${apmEsc(flagVal)}" alt="${apmEsc(countryName || '')}" class="apm-flag-img">`;
        }
        return `<span aria-hidden="true">${apmEsc(flagVal)}</span>`;
    }

    function getInitials(name) {
        return String(name || '')
            .split(/\s+/)
            .filter(Boolean)
            .slice(0, 2)
            .map(p => p[0].toUpperCase())
            .join('') || 'GM';
    }

    // Resolve any author name or co-author string to a popular author profile (>= 2 books)
    function resolveAuthorProfile(authorQuery) {
        const db = window.CHESS_AUTHORS_DATA;
        if (!db || !authorQuery) return null;

        const clean = String(authorQuery).normalize('NFC').trim();
        if (db[clean]) return db[clean];

        // If book author is mapped via collections.js canonical helper, try first canonicalized token
        const parts = clean.split(',').map(s => s.trim()).filter(Boolean);
        for (const p of parts) {
            if (db[p]) return db[p];
        }

        // Case-insensitive & surname match across CHESS_AUTHORS_DATA
        const low = clean.toLowerCase().replace(/ё/g, 'е');
        for (const [k, prof] of Object.entries(db)) {
            if (k.toLowerCase().replace(/ё/g, 'е') === low) return prof;
            if ((prof.name_uk || '').toLowerCase() === low || (prof.name_en || '').toLowerCase() === low) return prof;
        }

        const tokens = low.split(/[\s.,]+/).filter(t => t.length >= 3);
        for (const tok of tokens) {
            for (const [k, prof] of Object.entries(db)) {
                const kSurn = k.toLowerCase().replace(/ё/g, 'е').split(/[\s.,]+/)[0];
                if (kSurn === tok) return prof;
            }
        }
        return null;
    }
    window.resolveAuthorProfile = resolveAuthorProfile;

    // Collect all books written or co-authored by this canonical author
    function getBooksForAuthor(canonicalId) {
        const target = String(canonicalId || '').normalize('NFC').trim();
        if (!target) return [];

        const sourceList = (typeof collectionsState !== 'undefined' && Array.isArray(collectionsState.allBooks) && collectionsState.allBooks.length)
            ? collectionsState.allBooks
            : (Array.isArray(window.CHESS_BOOKS_CACHE) ? window.CHESS_BOOKS_CACHE : []);

        const matched = [];
        const surn = target.toLowerCase().replace(/ё/g, 'е').split(/[\s.,]+/)[0];

        for (const b of sourceList) {
            if (!b) continue;
            if (typeof isMagazineBook === 'function' && isMagazineBook(b)) continue;

            const cleanA = b.cleanAuthor || (typeof getBookAuthorClean === 'function' ? getBookAuthorClean(b) : (b.author || ''));
            const parts = String(cleanA).split(',').map(s => s.trim());
            const isExact = parts.some(p => p === target);

            let isTokenMatch = isExact;
            if (!isTokenMatch && surn.length >= 4) {
                const rawLow = String(b.author || '').toLowerCase().replace(/ё/g, 'е');
                const re = new RegExp(`(^|[\\s,.])${surn.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}([\\s,.]|$)`);
                isTokenMatch = re.test(rawLow);
            }
            if (isTokenMatch) {
                matched.push(b);
            }
        }

        return matched.sort((a, b) => {
            const yA = parseInt(a.year, 10) || 9999;
            const yB = parseInt(b.year, 10) || 9999;
            if (yA !== yB) return yA - yB;
            return String(a.title || '').localeCompare(String(b.title || ''), 'uk');
        });
    }
    window.getBooksForAuthor = getBooksForAuthor;

    function ensureAuthorDialog() {
        let dlg = document.getElementById('author-profile-modal');
        if (!dlg) {
            dlg = document.createElement('dialog');
            dlg.id = 'author-profile-modal';
            dlg.className = 'author-profile-dialog';
            dlg.setAttribute('closedby', 'any');
            dlg.setAttribute('aria-labelledby', 'author-modal-title');
            document.body.appendChild(dlg);
        }

        if (!dlg.dataset.apmBound) {
            dlg.dataset.apmBound = '1';

            // Progressive enhancement fallback for light-dismiss when closedby is unsupported (e.g. Safari)
            if (!('closedBy' in HTMLDialogElement.prototype)) {
                let pressedOutside = false;
                const isOutside = (e) => {
                    const r = dlg.getBoundingClientRect();
                    return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
                };
                dlg.addEventListener('pointerdown', (e) => { pressedOutside = isOutside(e); });
                dlg.addEventListener('pointerup', (e) => {
                    if (pressedOutside && isOutside(e) && dlg.open) dlg.close();
                    pressedOutside = false;
                });
            }

            dlg.addEventListener('cancel', () => {
                window._authorDialogDismissedAt = Date.now();
            });

            dlg.addEventListener('close', () => {
                window._authorDialogDismissedAt = Date.now();
                if (!window._openingBookFromAuthor) {
                    currentAuthorId = null;
                }
            });
        }
        activeDialog = dlg;
        return dlg;
    }

    function openAuthorProfileModal(authorQuery) {
        const prof = (authorQuery && typeof authorQuery === 'object' && authorQuery.bio_uk)
            ? authorQuery
            : resolveAuthorProfile(authorQuery);

        // If the author is a World Champion, open the main menu Champion Modal directly
        const champId = prof && prof.championId ? prof.championId : null;
        if (typeof window.openChampionModal === 'function') {
            if (champId) {
                window.openChampionModal(champId);
                return true;
            }
            if (!prof && typeof window.findWorldChampionByAuthor === 'function') {
                const champ = window.findWorldChampionByAuthor(typeof authorQuery === 'string' ? authorQuery : '');
                if (champ) {
                    window.openChampionModal(champ);
                    return true;
                }
            }
        }

        if (!prof) {
            // Fallback for single-book authors: filter table in Library if available
            if (typeof openAuthor === 'function' && typeof authorQuery === 'string') {
                openAuthor(authorQuery);
            }
            return false;
        }

        const dlg = ensureAuthorDialog();
        currentAuthorId = prof.id;
        const isEn = window.i18n && window.i18n.currentLang === 'en';

        const name = (isEn ? prof.name_en : prof.name_uk) || prof.id;
        const country = isEn ? prof.country_en : prof.country_uk;
        const years = isEn ? prof.years_en : prof.years_uk;
        const title = isEn ? prof.title_en : prof.title_uk;
        const eloDisp = isEn ? prof.eloDisplay_en : prof.eloDisplay_uk;
        const topics = isEn ? prof.topics_en : prof.topics_uk;
        const bio = isEn ? prof.bio_en : prof.bio_uk;
        const facts = (isEn ? prof.facts_en : prof.facts_uk) || [];

        const authorBooks = getBooksForAuthor(prof.id);
        const booksCount = authorBooks.length || prof.booksCount || 0;

        const booksWord = isEn ? 'books' : 'книг';
        const pageSuffix = isEn ? ' p.' : ' с.';
        const aboutLabel = apmT('author_about_section', isEn ? 'Biography' : 'Біографія');
        const factsLabel = apmT('author_facts_section', isEn ? 'Interesting Facts & Legacy' : 'Цікаві факти та внесок');
        const booksSectionLabel = apmT('author_books_section', isEn ? 'Authored & Co-authored Books' : 'Написана література');
        const yearsLabel = apmT('author_years_label', isEn ? 'Years' : 'Роки');
        const peakEloLabel = apmT('author_peak_elo_label', isEn ? 'Peak Elo:' : 'Піковий ELO:');
        const booksCountLabel = apmT('author_books_count_label', isEn ? 'Books in Vault:' : 'Книг у базі:');
        const showTableLabel = apmT('author_show_in_table', isEn ? 'Show in Library Table' : 'Показати в таблиці');
        const closeLabel = apmT('modal_close', isEn ? 'Close' : 'Закрити');

        const initials = getInitials(name);
        const monogramHtml = `
            <div class="apm-portrait-monogram" ${prof.portrait ? 'style="display:none;"' : ''}>
                <span class="apm-monogram-crown" aria-hidden="true">${prof.championId ? '👑' : '♟️'}</span>
                <span class="apm-monogram-initials">${apmEsc(initials)}</span>
                <span class="apm-monogram-sub">Chess Vault</span>
            </div>`;

        const portraitHtml = prof.portrait
            ? `<img src="${apmEsc(prof.portrait)}" alt="${apmEsc(name)}" class="apm-portrait-img"
                    onerror="this.style.display='none'; if(this.nextElementSibling) this.nextElementSibling.style.display='flex';">
               ${monogramHtml}`
            : monogramHtml;

        const booksHtml = authorBooks.map((b, i) => {
            const fmt = (b.format || 'pdf').toUpperCase();
            const yr = (b.year && b.year !== '---') ? b.year : '';
            const pgs = b.pages ? `${b.pages}${pageSuffix}` : '';
            return `
                <button type="button" class="apm-book-btn" data-apm-book-idx="${i}">
                    <span class="apm-book-icon" aria-hidden="true">📘</span>
                    <div class="apm-book-info">
                        <span class="apm-book-title">${apmEsc(b.title || b.id)}</span>
                        <div class="apm-book-meta">
                            ${yr ? `<span>📅 ${apmEsc(yr)}</span>` : ''}
                            ${pgs ? `<span>📖 ${apmEsc(pgs)}</span>` : ''}
                            <span class="apm-book-fmt">${apmEsc(fmt)}</span>
                            ${b.sizeDisplay ? `<span>💾 ${apmEsc(b.sizeDisplay)}</span>` : ''}
                        </div>
                    </div>
                    <span class="apm-book-arrow" aria-hidden="true">›</span>
                </button>`;
        }).join('');

        dlg.innerHTML = `
            <div class="apm-card">
                <button type="button" class="apm-close-btn" id="apm-close-btn" aria-label="${apmEsc(closeLabel)}">✕</button>

                <div class="apm-hero">
                    <div class="apm-portrait-wrap">
                        ${portraitHtml}
                    </div>
                    <div class="apm-hero-info">
                        <div class="apm-badges-row">
                            <span class="apm-title-badge">${prof.championId ? '👑' : '✍️'} ${apmEsc(title)}</span>
                            ${country ? `<span class="apm-country-badge">${getFlagMarkup(prof.flag, country)} <span>${apmEsc(country)}</span></span>` : ''}
                        </div>
                        <h1 id="author-modal-title" class="apm-name">${apmEsc(name)}</h1>
                        <div class="apm-meta-line">
                            ${years ? `<span class="apm-years-pill">${yearsLabel}: <strong>${apmEsc(years)}</strong></span>` : ''}
                            ${topics ? `<span class="apm-topics-pill">🏷️ ${apmEsc(topics)}</span>` : ''}
                        </div>
                        <div class="apm-counts-summary">
                            ${eloDisp ? `
                            <div class="apm-count-pill">
                                <span>⚡ ${peakEloLabel}</span>
                                <strong class="apm-elo-val">${apmEsc(eloDisp)}</strong>
                            </div>` : ''}
                            <div class="apm-count-pill">
                                <span>📚 ${booksCountLabel}</span>
                                <strong>${booksCount}</strong>
                            </div>
                        </div>
                    </div>
                </div>

                <section class="apm-section">
                    <h2 class="apm-section-title">📖 ${apmEsc(aboutLabel)}</h2>
                    <p class="apm-bio-text">${apmEsc(bio)}</p>
                </section>

                ${facts.length > 0 ? `
                <section class="apm-section">
                    <h2 class="apm-section-title">⚡ ${apmEsc(factsLabel)}</h2>
                    <ul class="apm-facts-list">
                        ${facts.map(f => `<li>${apmEsc(f)}</li>`).join('')}
                    </ul>
                </section>` : ''}

                <section class="apm-books-frame">
                    <div class="apm-books-header">
                        <div class="apm-books-title-group">
                            <h2 class="apm-books-title">📚 ${apmEsc(booksSectionLabel)}</h2>
                            <span class="apm-books-total-pill">${booksCount} ${booksWord}</span>
                        </div>
                        <button type="button" class="apm-show-table-btn" id="apm-show-table-btn">
                            <span>🔍</span>
                            <span>${apmEsc(showTableLabel)}</span>
                        </button>
                    </div>
                    <div class="apm-books-list">
                        ${booksHtml}
                    </div>
                </section>
            </div>
        `;

        const closeBtn = dlg.querySelector('#apm-close-btn');
        if (closeBtn) closeBtn.addEventListener('click', () => dlg.close());

        const tableBtn = dlg.querySelector('#apm-show-table-btn');
        if (tableBtn) {
            tableBtn.addEventListener('click', () => {
                window._pendingAuthorProfileReturn = null;
                dlg.close();
                if (typeof openAuthor === 'function') {
                    openAuthor(prof.id);
                } else {
                    window.location.href = `library.html?author=${encodeURIComponent(prof.id)}`;
                }
            });
        }

        dlg.querySelectorAll('.apm-book-btn[data-apm-book-idx]').forEach(btn => {
            btn.addEventListener('click', () => {
                const idx = parseInt(btn.getAttribute('data-apm-book-idx'), 10);
                const bookObj = authorBooks[idx];
                if (bookObj && typeof openBookModal === 'function') {
                    window._openingBookFromAuthor = true;
                    window._pendingAuthorProfileReturn = prof.id;
                    dlg.close();
                    window._openingBookFromAuthor = false;
                    openBookModal(bookObj);
                }
            });
        });

        const cardEl = dlg.querySelector('.apm-card');
        if (cardEl) cardEl.scrollTop = 0;

        if (!dlg.open) {
            dlg.showModal();
        }
        return true;
    }

    window.openAuthorProfileModal = openAuthorProfileModal;
    window.closeAuthorProfileModal = function () {
        if (activeDialog && activeDialog.open) activeDialog.close();
    };

    window.addEventListener('chessVaultLanguageChanged', () => {
        if (activeDialog && activeDialog.open && currentAuthorId) {
            openAuthorProfileModal(currentAuthorId);
        }
    });
})();
