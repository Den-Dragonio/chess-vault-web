const ARCHIVE_ID = '1971_20260223';
let allBooks = [];
let activeSortKey = 'sizeRaw';
let activeSortDir = -1; // -1 = за спаданням (↓), 1 = за зростанням (↑)
window.activeFormatFilter = null; // null | 'pdf' | 'djvu' | 'doc'
let currentUser = null;

const alphaCollator = new Intl.Collator(['uk', 'ru', 'en'], { sensitivity: 'base', numeric: true });

function cleanAlphaSortText(str) {
    return String(str || '')
        .normalize('NFC')
        .replace(/^[«»"'„“”‘’\(\[\s—–._-]+/, '')
        .trim();
}

function isNumericOrMissingLabel(cleaned) {
    if (!cleaned || cleaned === '---') return true;
    if (/^\d/.test(cleaned)) return true;
    if (!/^\p{L}/u.test(cleaned)) return true;
    if (/^(?:[IVXLCDM]{2,8}|[IVX])(?=[\s\-—–,):]|$)/.test(cleaned)) return true;
    return false;
}

function compareBooks(a, b, key = activeSortKey, dir = activeSortDir) {
    const avA = (a && a.inArchive !== false) ? 1 : 0;
    const avB = (b && b.inArchive !== false) ? 1 : 0;
    if (avA !== avB) return avB - avA;

    if (key === 'sizeRaw') {
        return ((Number(a.sizeRaw) || 0) - (Number(b.sizeRaw) || 0)) * dir;
    }

    if (key === 'pages') {
        const pA = Number(a.pages) || 0;
        const pB = Number(b.pages) || 0;
        const validA = pA > 0;
        const validB = pB > 0;
        if (validA !== validB) return validA ? -1 : 1;
        if (pA !== pB) return (pA - pB) * dir;
        return (Number(b.sizeRaw) || 0) - (Number(a.sizeRaw) || 0);
    }

    if (key === 'year') {
        const yA = parseInt(a.year, 10);
        const yB = parseInt(b.year, 10);
        const validA = !isNaN(yA) && yA > 0;
        const validB = !isNaN(yB) && yB > 0;
        if (validA !== validB) return validA ? -1 : 1;
        if (yA !== yB) return (yA - yB) * dir;
        return (Number(b.sizeRaw) || 0) - (Number(a.sizeRaw) || 0);
    }

    if (key === 'format') {
        const fA = String(a.format || '').toLowerCase().trim();
        const fB = String(b.format || '').toLowerCase().trim();
        if (fA !== fB) return fA.localeCompare(fB) * dir;
        return (Number(b.sizeRaw) || 0) - (Number(a.sizeRaw) || 0);
    }

    if (key === 'title' || key === 'author') {
        const rawA = key === 'title' ? a.title : a.author;
        const rawB = key === 'title' ? b.title : b.author;
        const cA = cleanAlphaSortText(rawA);
        const cB = cleanAlphaSortText(rawB);
        const numA = isNumericOrMissingLabel(cA);
        const numB = isNumericOrMissingLabel(cB);
        // Книги з цифрами не враховуються першими ні з початку (↑), ні з кінця (↓)
        if (numA !== numB) return numA ? 1 : -1;
        const cmp = alphaCollator.compare(cA, cB);
        if (cmp !== 0) return cmp * dir;
        return (Number(b.sizeRaw) || 0) - (Number(a.sizeRaw) || 0);
    }

    return ((Number(b.sizeRaw) || 0) - (Number(a.sizeRaw) || 0));
}
window.compareBooks = compareBooks;

function matchesFormatFilter(book, filterFmt = window.activeFormatFilter) {
    if (!filterFmt) return true;
    const raw = String((book && book.format) || '').toLowerCase().trim();
    if (filterFmt === 'djvu') return raw === 'djvu' || raw === 'djv';
    if (filterFmt === 'doc') return raw === 'doc' || raw === 'docx';
    return raw === filterFmt;
}
window.matchesFormatFilter = matchesFormatFilter;

function sortBooksBySizeDesc(books) {
    if (!Array.isArray(books)) return books;
    return books.sort((a, b) => compareBooks(a, b, 'sizeRaw', -1));
}

// =============================================
// FIREBASE — compat SDK (вже ініціалізовано в auth-shared.js)
// =============================================
const db = firebase.firestore();

// =============================================
// ФОН — ШАХОВІ КООРДИНАТИ
// =============================================
const chessFiles = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];
const chessRanks = ['1', '2', '3', '4', '5', '6', '7', '8'];
const chessSquares = [];
for (const f of chessFiles) for (const r of chessRanks) chessSquares.push(f + r);

const grid = document.getElementById('bg-grid-container');
const cells = [];
if (grid) {
    for (let i = 0; i < 150; i++) {
        const c = document.createElement('div');
        c.className = 'grid-cell';
        c.innerText = chessSquares[Math.floor(Math.random() * chessSquares.length)];
        const data = { el: c, x: Math.random() * 100, y: Math.random() * 250 - 150, speed: 0.008 + Math.random() * 0.01 };
        c.style.left = data.x + 'vw';
        grid.appendChild(c);
        cells.push(data);
    }
    function animate() {
        cells.forEach(c => {
            c.y += c.speed;
            if (c.y > 110) { c.y = -20; c.el.innerText = chessSquares[Math.floor(Math.random() * chessSquares.length)]; }
            c.el.style.top = c.y + 'vh';
        });
        requestAnimationFrame(animate);
    }
    animate();
}

// =============================================
// СТЕЖЕННЯ ЗА АВТОРИЗАЦІЄЮ
// =============================================
auth.onAuthStateChanged(user => { currentUser = user; });

// =============================================
// =============================================
// СТАТИСТИКА ТА ДОПОМІЖНІ ФУНКЦІЇ
// =============================================
function updateLibraryStats(books) {
    const totalCount = books.length;
    const totalBytes = books.reduce((sum, b) => sum + (b.sizeRaw || 0), 0);
    const totalGB = totalBytes / 1024 / 1024 / 1024;
    const isEn = window.i18n && window.i18n.currentLang === 'en';
    const unitGB = isEn ? 'GB' : 'ГБ';
    const unitMB = isEn ? 'MB' : 'МБ';
    const sizeStr = totalGB >= 1
        ? totalGB.toFixed(2) + ' ' + unitGB
        : (totalBytes / 1024 / 1024).toFixed(0) + ' ' + unitMB;
    const statsEl = document.getElementById('lib-stats');
    const filesLabel = isEn ? 'files' : 'файлів';
    if (statsEl) statsEl.textContent = `📚 ${totalCount} ${filesLabel} · 💾 ${sizeStr}`;
}

function applyUrlSearch() {
    const urlParams = new URLSearchParams(window.location.search);
    const authorParam = urlParams.get('author');
    if (authorParam) {
        if (typeof openAuthorOrProfile === 'function') {
            openAuthorOrProfile(authorParam);
        } else if (typeof openAuthor === 'function') {
            openAuthor(authorParam);
        }
    }
    const searchParam = urlParams.get('search');
    if (searchParam) {
        const searchInput = document.getElementById('lib-search-input');
        if (searchInput) {
            searchInput.value = searchParam;
            if (typeof renderFilteredBooks === 'function') {
                renderFilteredBooks();
            } else {
                searchInput.dispatchEvent(new Event('input'));
            }
        }
    }
}

function getLocalCachedBooks() {
    // 1. Попередньо скомпільований кеш з books-cache.js (швидкість 0 мс)
    if (window.CHESS_BOOKS_CACHE && Array.isArray(window.CHESS_BOOKS_CACHE) && window.CHESS_BOOKS_CACHE.length > 0) {
        return window.CHESS_BOOKS_CACHE;
    }
    // 2. Локальне сховище браузера (localStorage)
    try {
        const stored = localStorage.getItem('chess_vault_books_cache_v3');
        if (stored) {
            const parsed = JSON.parse(stored);
            if (Array.isArray(parsed) && parsed.length > 0) {
                return parsed;
            }
        }
    } catch (e) {
        console.warn('Помилка читання localStorage:', e);
    }
    return null;
}

// =============================================
// ЗАВАНТАЖЕННЯ ДАНИХ З INTERNET ARCHIVE (ТОМ 1 + ТОМ 2)
// =============================================
const ARCHIVE_ITEMS = [
    { id: '1971_20260223', name: 'Том 1' },
    { id: '1971_20260223_vol2', name: 'Том 2' }
];

async function fetchArchiveData() {
    // ЕТАП 1: Миттєво відображаємо збережений каталог (0 секунд затримки)
    const cached = getLocalCachedBooks();
    let hasLoadedCache = false;

    if (cached && cached.length > 0) {
        allBooks = sortBooksBySizeDesc([...cached]);
        hasLoadedCache = true;
        if (typeof initCollections === 'function') {
            initCollections(allBooks);
        } else {
            renderTable(allBooks);
        }
        updateSortButtonsUI('sizeRaw', -1);
        updateLibraryStats(allBooks);
        applyUrlSearch();
    }

    // ЕТАП 2: Опитуємо всі доступні томи Internet Archive паралельно
    try {
        const fetchResults = await Promise.allSettled(
            ARCHIVE_ITEMS.map(async (vol) => {
                const controller = new AbortController();
                const timeoutId = setTimeout(() => controller.abort(), 7000);
                try {
                    const response = await fetch(`https://archive.org/metadata/${vol.id}?_=${Date.now()}`, {
                        signal: controller.signal,
                        headers: { 'Accept': 'application/json' }
                    });
                    clearTimeout(timeoutId);
                    if (!response.ok) return { volId: vol.id, files: [] };
                    const data = await response.json();
                    if (!data || !Array.isArray(data.files)) return { volId: vol.id, files: [] };
                    return { volId: vol.id, files: data.files };
                } catch (e) {
                    clearTimeout(timeoutId);
                    return { volId: vol.id, files: [] };
                }
            })
        );

        const ALLOWED = ['.pdf', '.djvu', '.djv', '.epub', '.cbr', '.cbz', '.txt', '.doc', '.docx'];
        const IGNORED_FILES = new Set(['test_file.txt']);
        const normKey = (s) => String(s || '').normalize('NFC').trim().toLowerCase();
        const booksMap = new Map();

        // 1. Спочатку заповнюємо вже завантаженими з кешу, щоб нічого не втратити
        if (hasLoadedCache && Array.isArray(cached)) {
            cached.forEach(b => {
                if (b && b.id) booksMap.set(normKey(b.id), b);
            });
        }

        // 2. Додаємо/оновлюємо дані з усіх відповідей серверів
        let anyNetworkSuccess = false;
        fetchResults.forEach(res => {
            if (res.status === 'fulfilled' && res.value && res.value.files && res.value.files.length > 0) {
                anyNetworkSuccess = true;
                const volId = res.value.volId;
                const validFiles = res.value.files.filter(f =>
                    f.source !== 'derivative' &&
                    !IGNORED_FILES.has((f.name || '').toLowerCase()) &&
                    !String(f.name || '').startsWith(`${volId}_`) &&
                    ALLOWED.some(ext => f.name.toLowerCase().endsWith(ext))
                );

                validFiles.forEach(f => {
                    const nfcName = f.name.normalize('NFC');
                    const fileName = nfcName.replace(/\.[^/.]+$/, '');
                    const match = fileName.match(/(.*?)\s*-\s*(.*)\s*\((\d{4})\)/);
                    const mapKey = normKey(f.name);
                    const existing = booksMap.get(mapKey) || {};
                    const canonicalId = existing.id || nfcName;
                    const pages = (window.CHESS_PAGE_COUNTS && (window.CHESS_PAGE_COUNTS[canonicalId] || window.CHESS_PAGE_COUNTS[canonicalId.toLowerCase()]))
                        || (window.CHESS_DESCRIPTIONS && (window.CHESS_DESCRIPTIONS[canonicalId]?.pages || window.CHESS_DESCRIPTIONS[canonicalId.toLowerCase()]?.pages))
                        || null;

                    const isMulti = existing.formats;
                    if (!isMulti) {
                        // Використовуємо точну (NFD або NFC) назву f.name зі сховища Archive.org для URL!
                        const safeUrl = `https://archive.org/download/${volId}/${encodeURIComponent(f.name)}`;
                        const rawExt = f.name.split('.').pop().toLowerCase();
                        const bookObj = {
                            ...existing,
                            author: existing.author || (match ? match[1].trim() : fileName.split('-')[0].trim()),
                            title: existing.title || (match ? match[2].trim() : fileName),
                            year: (existing.year && existing.year !== '---') ? existing.year : (match ? match[3] : '---'),
                            pages: pages ? parseInt(pages, 10) : (existing.pages || null),
                            format: rawExt === 'djv' ? 'djvu' : rawExt,
                            sizeDisplay: (f.size / 1024 / 1024).toFixed(2) + ' MB',
                            sizeRaw: parseInt(f.size) || 0,
                            url: safeUrl,
                            id: canonicalId,
                            archiveVolume: volId,
                            inArchive: true,
                            eloMin: existing.eloMin || 1400,
                            eloMax: existing.eloMax || 1800,
                            eloAvg: existing.eloAvg || 1600,
                            eloLevel: existing.eloLevel || 'intermediate',
                            eloDisplay: existing.eloDisplay || '1400–1800',
                            eloPercent: existing.eloPercent || 50
                        };
                        booksMap.set(mapKey, bookObj);
                    }
                });
            }
        });

        const unifiedBooks = Array.from(booksMap.values()).sort((a, b) => compareBooks(a, b, activeSortKey, activeSortDir));

        if (unifiedBooks.length > 0) {
            // Зберігаємо актуальний об'єднаний каталог
            try {
                localStorage.setItem('chess_vault_books_cache_v3', JSON.stringify(unifiedBooks));
                localStorage.removeItem('chess_vault_books_cache_v2');
                localStorage.removeItem('chess_vault_books_cache');
            } catch (e) {}

            const countChanged = unifiedBooks.length !== allBooks.length;
            allBooks = unifiedBooks;

            if (!hasLoadedCache || countChanged) {
                if (typeof initCollections === 'function') {
                    initCollections(allBooks);
                } else {
                    renderTable(allBooks.filter(b => matchesFormatFilter(b)));
                }
                updateSortButtonsUI(activeSortKey, activeSortDir);
                updateFormatBubblesUI();
                if (typeof renderFilteredBooks !== 'function') {
                    updateLibraryStats(allBooks.filter(b => matchesFormatFilter(b)));
                }
                applyUrlSearch();
            }
        }

        // Фоновий авто-скрапер для нових книг
        if (typeof autoScrapeNewBooks === 'function') {
            autoScrapeNewBooks(allBooks).catch(e => console.warn('autoScrape error:', e));
        }

    } catch (err) {
        console.warn('Помилка фонового опитування архівів:', err.message);
        if (hasLoadedCache && allBooks.length > 0) {
            console.log(`ℹ️ Каталог успішно завантажено з автономного кешу (${allBooks.length} книг).`);
            return;
        }

        const body = document.getElementById('books-table-body');
        if (body) {
            body.innerHTML = `
                <tr>
                    <td colspan="7" class="loading-row" style="padding: 40px 20px; text-align: center;">
                        <div style="font-size: 1.3rem; margin-bottom: 8px;">⚠️ Сервери Internet Archive тимчасово недоступні (перевантаження)</div>
                        <div style="font-size: 0.95rem; opacity: 0.7; margin-bottom: 16px;">Помилка: ${err.message || '502 Bad Gateway / Offline'}</div>
                        <button onclick="fetchArchiveData()" class="sort-btn" style="padding: 8px 20px; cursor: pointer; font-size: 1rem;">🔄 Спробувати знову</button>
                    </td>
                </tr>
            `;
        }
    }
}

// =============================================
// РЕНДЕР ТАБЛИЦІ
// =============================================
function renderTable(books) {
    const container = document.getElementById('books-table-body');
    if (!container) return;
    const isEn = window.i18n && window.i18n.currentLang === 'en';
    const noBooksMsg = window.i18n ? window.i18n.t('lib_no_books') : 'Нічого не знайдено';
    const dlText = isEn ? 'Download' : 'Скачати';
    const pageSuffix = isEn ? ' p.' : ' с.';

    if (books.length === 0) {
        container.innerHTML = `<tr><td colspan="7" class="loading-row">📭 ${noBooksMsg}</td></tr>`;
        return;
    }
    container.innerHTML = books.map((b, idx) => {
        const isAvailable = Boolean(b.url || b.inArchive);
        let bookUrl = b.url || '';
        if (!bookUrl && b.id && b.inArchive) {
            bookUrl = `https://archive.org/download/1971_20260223/${encodeURIComponent(b.id)}`;
        }
        if (bookUrl && bookUrl.includes('1971_20260223_vol2')) {
            bookUrl = bookUrl.replace('1971_20260223_vol2', '1971_20260223');
        }

        const actionBtn = isAvailable
            ? `<button class="download-link download-btn-js"
                        data-url="${bookUrl}"
                        data-available="true"
                        data-title="${(b.title || '').replace(/"/g, '&quot;')}"
                        data-author="${(b.author || '').replace(/"/g, '&quot;')}"
                        data-id="${(b.id || '').replace(/"/g, '&quot;')}"
                        data-format="${b.format || 'pdf'}"
                        data-size="${b.sizeDisplay || '—'}">
                    <span>⬇</span><span>${dlText}</span>
                </button>`
            : `<button class="download-link download-btn-js btn-unavailable"
                        data-url=""
                        data-available="false"
                        data-title="${(b.title || '').replace(/"/g, '&quot;')}"
                        data-author="${(b.author || '').replace(/"/g, '&quot;')}"
                        data-id="${(b.id || '').replace(/"/g, '&quot;')}"
                        data-format="${b.format || 'pdf'}"
                        data-size="${b.sizeDisplay || '—'}"
                        title="${isEn ? 'Not uploaded to online archive yet' : 'Ще не завантажено в онлайн-архів'}">
                    <span>📁</span><span>${isEn ? 'Offline' : 'Офлайн'}</span>
                </button>`;

        return `
        <tr data-book-idx="${idx}" style="cursor:pointer">
            <td class="col-author">${b.author}</td>
            <td class="col-title">${b.title}</td>
            <td class="col-year">${b.year}</td>
            <td class="col-pages">${b.pages ? b.pages + pageSuffix : '—'}</td>
            <td class="col-format"><span class="badge format-${b.format}">${b.format}</span></td>
            <td class="col-size">${b.sizeDisplay}</td>
            <td class="col-action">
                ${actionBtn}
            </td>
        </tr>
    `;
    }).join('');

    // Прив'язуємо обробники до кнопок скачування
    container.querySelectorAll('.download-btn-js').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation(); // не відкривати модал при кліку на кнопку
            if (typeof window.onDownloadClick === 'function') {
                window.onDownloadClick(btn);
            }
        });
    });

    // Клік по рядку → відкрити модальне вікно з деталями книги
    container.querySelectorAll('tr[data-book-idx]').forEach(row => {
        row.addEventListener('click', () => {
            const idx = parseInt(row.dataset.bookIdx, 10);
            if (!isNaN(idx) && books[idx]) {
                openBookModal(books[idx]);
            }
        });
    });
}

// =============================================
// СИСТЕМА СПОВІЩЕНЬ БІБЛІОТЕКИ
// =============================================
function showLibToast(msg, type = 'ok', actionText = null, onAction = null) {
    if (typeof window.showToast === 'function') {
        return window.showToast(msg, type, actionText, onAction);
    }
}
window.showLibToast = showLibToast;

// =============================================
// ПОШУК, СОРТУВАННЯ В ХЕДЕРІ ТАБЛИЦІ ТА ФІЛЬТРАЦІЯ ЗА ФОРМАТОМ
// =============================================
document.getElementById('lib-search-input').addEventListener('input', e => {
    if (typeof renderFilteredBooks === 'function') {
        renderFilteredBooks();
    } else {
        const q = e.target.value.toLowerCase();
        renderTable(allBooks.filter(b =>
            matchesFormatFilter(b) &&
            (b.title.toLowerCase().includes(q) || b.author.toLowerCase().includes(q) || b.year.includes(q))
        ));
    }
});

function updateSortButtonsUI(activeKey = activeSortKey, dir = activeSortDir) {
    document.querySelectorAll('.books-table thead th.sortable-th[data-sort-key]').forEach(th => {
        const isThis = th.dataset.sortKey === activeKey;
        th.classList.toggle('is-sorted', isThis);
        th.setAttribute('aria-sort', isThis ? (dir === -1 ? 'descending' : 'ascending') : 'none');
        const arrowEl = th.querySelector('.th-sort-arrow');
        if (arrowEl) {
            arrowEl.textContent = isThis ? (dir === -1 ? '↓' : '↑') : '⇅';
        }
    });
    document.querySelectorAll('.mobile-sort-pill[data-sort-key]').forEach(btn => {
        const isThis = btn.dataset.sortKey === activeKey;
        btn.classList.toggle('is-sorted', isThis);
        btn.setAttribute('aria-pressed', isThis ? 'true' : 'false');
        const arrowEl = btn.querySelector('.th-sort-arrow');
        if (arrowEl) {
            arrowEl.textContent = isThis ? (dir === -1 ? '↓' : '↑') : '⇅';
        }
    });
}
window.updateSortButtonsUI = updateSortButtonsUI;

function updateFormatBubblesUI() {
    const activeFmt = window.activeFormatFilter || null;
    document.querySelectorAll('.format-bubble[data-format]').forEach(btn => {
        const isActive = btn.dataset.format === activeFmt;
        btn.classList.toggle('active', isActive);
        btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
    });
}
window.updateFormatBubblesUI = updateFormatBubblesUI;

function toggleFormatFilter(fmt) {
    const norm = String(fmt || '').toLowerCase().trim();
    window.activeFormatFilter = (window.activeFormatFilter === norm) ? null : norm;
    updateFormatBubblesUI();
    if (typeof renderFilteredBooks === 'function') {
        renderFilteredBooks();
    } else {
        const q = (document.getElementById('lib-search-input')?.value || '').toLowerCase().trim();
        const filtered = allBooks.filter(b =>
            matchesFormatFilter(b) &&
            (!q || b.title.toLowerCase().includes(q) || b.author.toLowerCase().includes(q) || b.year.includes(q))
        );
        renderTable(filtered);
        updateLibraryStats(filtered);
    }
}
window.toggleFormatFilter = toggleFormatFilter;

function sortBooks(key) {
    if (activeSortKey === key) {
        activeSortDir = -activeSortDir;
    } else {
        activeSortKey = key;
        activeSortDir = (key === 'sizeRaw') ? -1 : 1;
    }
    const sorter = (a, b) => compareBooks(a, b, activeSortKey, activeSortDir);
    allBooks.sort(sorter);
    if (typeof collectionsState !== 'undefined' && collectionsState.allBooks) {
        collectionsState.allBooks.sort(sorter);
    }
    updateSortButtonsUI(activeSortKey, activeSortDir);
    if (typeof renderFilteredBooks === 'function') {
        renderFilteredBooks();
    } else {
        renderTable(allBooks.filter(b => matchesFormatFilter(b)));
    }
}
window.sortBooks = sortBooks;

window.addEventListener('chessVaultLanguageChanged', () => {
    if (typeof renderFilteredBooks === 'function') {
        renderFilteredBooks();
    } else if (allBooks && allBooks.length > 0) {
        const filtered = allBooks.filter(b => matchesFormatFilter(b));
        renderTable(filtered);
        updateLibraryStats(filtered);
    }
});

// Escape повертає на головну сторінку, якщо всі модалки закриті
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' || e.key === 'Esc') {
        const bookOverlay = document.getElementById('book-detail-overlay');
        if (bookOverlay && bookOverlay.classList.contains('active')) return;

        const champOverlay = document.getElementById('champion-modal-overlay');
        if ((champOverlay && champOverlay.classList.contains('active')) || (window._championModalClosedAt && Date.now() - window._championModalClosedAt < 500)) return;

        const authorDlg = document.getElementById('author-profile-modal');
        if ((authorDlg && authorDlg.open) || (window._authorDialogDismissedAt && Date.now() - window._authorDialogDismissedAt < 500)) return;

        window.location.href = 'index.html';
    }
});

fetchArchiveData();