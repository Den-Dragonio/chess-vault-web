/* ==============================================
   BOOK MODAL JS — Chess Vault
   Стратегія пошуку метаданих:
   1. Firestore cache
   2. Open Library з транслітерацією імен (кирилиця → латиниця)
   3. Graceful fallback з базовими даними
   ============================================== */

const ARCHIVE_ID_MODAL = '1971_20260223';

const FORMAT_COLORS = {
    pdf: '#ff4757', djvu: '#2f3542', epub: '#8e44ad',
    cbr: '#e67e22', cbz: '#e67e22', txt: '#27ae60',
    doc: '#2980b9', docx: '#2980b9', chm: '#ffa502'
};
const CACHE_TTL_DAYS = 60;
const SCRAPE_DELAY_MS = 500;

// =============================================
// ТАБЛИЦЯ ТРАНСЛІТЕРАЦІЇ — шахові автори
// Ключ: кирилиця (з архіву), Значення: латиниця для пошуку в OL
// =============================================
const AUTHOR_TRANSLITERATE = {
    'Авербах': 'Averbakh',
    'Авербах, Бейлин': 'Averbakh Beilin',
    'Авербах, Верховский': 'Averbakh',
    'Авербах, Котов, Юдович': 'Averbakh Kotov',
    'Авербах,Тайманов': 'Averbakh Taimanov',
    'Алаторцев': 'Alatortsev',
    'Алехин': 'Alekhine',
    'Алёхин': 'Alekhine',
    'Багиров': 'Bagirov',
    'Батуринский': 'Baturinsky',
    'Белявский': 'Beliavsky',
    'Богданович': 'Bogdanovich',
    'Боголюбов': 'Bogoljubow',
    'Болеславский': 'Boleslavsky',
    'Бологан': 'Bologan',
    'Бондаревский': 'Bondarevsky',
    'Ботвинник': 'Botvinnik',
    'Бронштейн': 'Bronstein',
    'Васюков': 'Vasyukov',
    'Волчок': 'Volchok',
    'Геллер': 'Geller',
    'Гуфельд': 'Gufeld',
    'Дворецкий': 'Dvoretsky',
    'Долматов': 'Dolmatov',
    'Иливицкий': 'Ilivitsky',
    'Каспаров': 'Kasparov',
    'Кваша': 'Kvasha',
    'Керес': 'Keres',
    'Корчной': 'Korchnoi',
    'Костиков': 'Kostikov',
    'Котов': 'Kotov',
    'Кузьминых': 'Kuzminykh',
    'Купрейчик': 'Kupreichik',
    'Ларсен': 'Larsen',
    'Липницкий': 'Lipnitsky',
    'Лутиков': 'Lutikov',
    'Макогонов': 'Makogonov',
    'Матанович': 'Matanovic',
    'Михальчишин': 'Mikhalchishin',
    'Нежметдинов': 'Nezhmeditnov',
    'Нимцович': 'Nimzowitsch',
    'Нимцо-вич': 'Nimzowitsch',
    'Панченко': 'Panchenko',
    'Петросян': 'Petrosian',
    'Полугаевский': 'Polugaevsky',
    'Портиш': 'Portisch',
    'Романовский': 'Romanovsky',
    'Романов': 'Romanov',
    'Рудольф': 'Rudolf',
    'Рыбка': 'Rybka',
    'Смыслов': 'Smyslov',
    'Спасский': 'Spassky',
    'Таль': 'Tal',
    'Тайманов': 'Taimanov',
    'Тимман': 'Timman',
    'Тихонов': 'Tikhonov',
    'Фишер': 'Fischer',
    'Фурман': 'Furman',
    'Харитонов': 'Kharitonov',
    'Цешковский': 'Tseshkovsky',
    'Чистяков': 'Chistyakov',
    'Шамкович': 'Shamkovich',
    'Шахматная федерация': 'Chess Federation',
    'Штейн': 'Stein',
    'Эйве': 'Euwe',
    'Юдович': 'Yudovich',
};

// Транслітерація загального призначення (для авторів не в таблиці)
const CYRILLIC_MAP = {
    'а':'a','б':'b','в':'v','г':'g','д':'d','е':'e','ё':'yo','ж':'zh',
    'з':'z','и':'i','й':'y','к':'k','л':'l','м':'m','н':'n','о':'o',
    'п':'p','р':'r','с':'s','т':'t','у':'u','ф':'f','х':'kh','ц':'ts',
    'ч':'ch','ш':'sh','щ':'shch','ъ':'','ы':'y','ь':'','э':'e','ю':'yu',
    'я':'ya',
    'А':'A','Б':'B','В':'V','Г':'G','Д':'D','Е':'E','Ё':'Yo','Ж':'Zh',
    'З':'Z','И':'I','Й':'Y','К':'K','Л':'L','М':'M','Н':'N','О':'O',
    'П':'P','Р':'R','С':'S','Т':'T','У':'U','Ф':'F','Х':'Kh','Ц':'Ts',
    'Ч':'Ch','Ш':'Sh','Щ':'Shch','Ъ':'','Ы':'Y','Ь':'','Э':'E','Ю':'Yu',
    'Я':'Ya',
    // Ukrainian
    'і':'i','ї':'yi','є':'ye','І':'I','Ї':'Yi','Є':'Ye',
};

function transliterate(str) {
    return str.split('').map(ch => CYRILLIC_MAP[ch] !== undefined ? CYRILLIC_MAP[ch] : ch).join('');
}

function getLatinAuthor(cyrillicAuthor) {
    if (!cyrillicAuthor) return '';
    // Точний збіг в таблиці
    if (AUTHOR_TRANSLITERATE[cyrillicAuthor]) return AUTHOR_TRANSLITERATE[cyrillicAuthor];
    // Частковий збіг (перший автор зі списку через кому)
    const firstAuthor = cyrillicAuthor.split(/[,;]/)[0].trim();
    if (AUTHOR_TRANSLITERATE[firstAuthor]) return AUTHOR_TRANSLITERATE[firstAuthor];
    // Загальна транслітерація
    return transliterate(firstAuthor);
}

function getLatinTitle(cyrillicTitle) {
    if (!cyrillicTitle) return '';
    return transliterate(cyrillicTitle);
}

// =============================================
// ВІДКРИТТЯ / ЗАКРИТТЯ МОДАЛУ
// =============================================
function ensureBookModalElements() {
    let overlay = document.getElementById('book-detail-overlay');
    if (!overlay) {
        overlay = document.createElement('div');
        overlay.id = 'book-detail-overlay';
        overlay.innerHTML = `
            <div id="book-detail-card">
                <button id="book-detail-close">✕</button>
            </div>
        `;
        document.body.appendChild(overlay);
    } else if (!document.getElementById('book-detail-card')) {
        overlay.innerHTML = `
            <div id="book-detail-card">
                <button id="book-detail-close">✕</button>
            </div>
        `;
    }
    if (!overlay.dataset.listenersAttached) {
        overlay.dataset.listenersAttached = '1';
        overlay.addEventListener('click', function (e) {
            if (e.target === this) closeBookModal();
        });
        const closeBtn = overlay.querySelector('#book-detail-close');
        if (closeBtn) closeBtn.addEventListener('click', closeBookModal);
    }
    return overlay;
}

function slugifyBookKey(str, keepYear = true) {
    if (!str) return '';
    let t = String(str).normalize('NFC').toLowerCase();
    t = t.replace(/\.[^/.]+$/, '').replace(/ё/g, 'е');
    if (!keepYear) {
        t = t.replace(/\b(18|19|20)\d{2}\b/g, '');
    }
    return t.replace(/[^a-zа-яіїєґ0-9]+/g, '');
}
window.slugifyBookKey = slugifyBookKey;

const BOOK_LEGACY_ALIASES = {
    '2005_kasparov_mgp_vol_1_rus.djvu': 'Каспаров--MGP-1,от Стейница до Алёхина,2005.djvu',
    '2005_kasparov_mgp_vol_2_rus.djvu': 'Каспаров--MGP-2.от Эйве до Таля,2005.djvu',
    '2005_kasparov_mgp_vol_3_rus.djvu': 'Каспаров--MGP-3,от Петросяна до Спасского,2005.djvu',
    '2005_kasparov_mgp_vol_4_rus.djvu': 'Каспаров--MGP-4.Фишер и звёзды запада,2005.djvu',
    '2006_kasparov_mgp_vol_5_rus.djvu': 'Каспаров--MGP-5. Карпов и Корчной,2006.djvu',
    'kasparovcml.pdf': 'Каспаров - Шахматы как Модель Жизни, 2007.pdf',
    'ботвинник - 3 матча анатолия карпова (1975).djvu': 'Ботвинник--Три матча Анатолия Карпова,1975.djvu',
    'дворкович - андре лилиенталь (1989).djvu': 'Андре Лилиенталь,1989.djvu',
    'капабланка хосе-рауль - учебник шахматной игры,  2001.djvu': 'Капабланка - учебник шахматной игры.pdf',
    'последние шахматные лекции капабланки (1972).djvu': 'Капабланка - последние шахматные лекции.pdf',
    'последние шахматные лекции капабланки, 1972.djvu': 'Капабланка - последние шахматные лекции.pdf',
    'карпов - 50 миниатюр чемпионов мира (1986).djvu': 'Карпов--50 миниатюр чемпионов мира,1986i.djvu',
    'карпов - девятая вертикаль (1978).djvu': 'Карпов Анатолий--Девятая вертикаль,1978.djvu',
    'карпов - избранные партии 1969-1977 (1978).djvu': 'Карпов - Избранные партии 69-77,1978.djvu',
    'карпов, подгаец - защита каро-канн.гамбитная и закрытая системы (2006).djvu': 'Карпов, Подгаец - Защита Каро-Канн. Закрытая и гамбитная системы - 2006.djvu',
    'каспаров - великое противостояние.мои поединки с анатолием карповым.1975-1985.djvu': 'Каспаров - Великое противостояние.Мои поединки с Анатолием Карповым.1975-1985,2008.djvu',
    'каспаров - великое противостояние.мои поединки с анатолием карповым.1975-1985.pdf': 'Каспаров - Великое противостояние.Мои поединки с Анатолием Карповым.1975-1985,2008.djvu',
    'каспаров - великое противостояние.мои поединки с анатолием карповым.1986-1987.pdf': 'Каспаров - Великое противостояние.Мои поединки с Анатолием Карповым.1986-1987,2009.djvu',
    'каспаров - испытание временем (1985) (без фото).djvu': 'Каспаров - Испытание временем,1985.djvu',
    'каспаров, никитин - сицилианская защита.схевенинген (1984).djvu': 'Каспаров Г.К., Никитин А.С. - Сицилианская защита. Схевенинген, 1984.djvu',
    'керес, ботвинник - матч-турнир на первенство мира 1948 года (1999).djvu': 'Керес,Ботвинник--Матч-турнир 48 года,1999.djvu',
    'крамник, дамский - прорыв (2000).djvu': 'Крамник--Прорыв,2000.djvu',
    'ласкер эм. - мой матч с капабланкой(1925).djvu': 'Ласкер Эм. - Мой матч с Капабланкой,1925,600dpi.djvu',
    'эм.ласкер - мой матч с капабланкой (1925).djvu': 'Ласкер Эм. - Мой матч с Капабланкой,1925,600dpi.djvu',
    'левенфиш, смыслов - теория ладейных окончаний (1986).djvu': 'Смыслов - Теория ладейных окончаний,1986.pdf',
    'лилиенталь - жизнь-шахматам (1969).djvu': 'Лилиенталь Андре. Жизнь--шахматам,1969.djvu',
    'сосонко - я знал капабланку,2001.djvu': 'Сосонко Г. - Я знал Капабланку (2001).djvu',
    'таль - в огонь атаки.pdf': 'Таль, Дамский - В огонь атаки (1978).djvu',
    'фишер - мои 60 памятных матчей.djvu': 'Фишер - Мои 60 памятных партий (2006).djvu',
    'фишер р. д. - мои 60 памятных партий.pdf': 'Фишер - Мои 60 памятных партий (2006).djvu',
    'фишер р. д. - бобби фишер учит играть в шахматы - 1991.pdf': 'Фишер - Бобби Фишер учит играть в шахматы (1990).djvu',
    'фишер роберт джеймс - бобби фишер учит играть в шахматы - 1991.djvu': 'Фишер - Бобби Фишер учит играть в шахматы (1990).djvu',
    'эйве - стратегия и тактика, 2002.djvu': 'Эйве - Стратегия и тактика. Курс шахматных лекций (2002).djvu',
    'эйве,принс - баловень каиссы (1990).djvu': 'Эйве,Принс--Баловень Каиссы Х.Р. Капабланка (1888-1942),1990.djvu',
    'endgame_troitzky_500': 'Троицкий - Сборник шахматных этюдов,1935.djvu',
    'endgame_panchenko_theory': 'Панченко - Теория и практика шахматных окончаний - 2006.djvu',
    'endgame_ece_vol1': 'Энциклопедия шахматных окончаний,1982.djvu',
    'endgame_ece_vol2': 'Энциклопедия шахматных окончаний,1985.djvu',
    'endgame_ece_vol4': 'Энциклопедия Шахматных Окончаний-4.Ферзевые, 1989.djvu',
    'endgame_nunn_secrets_pawns': 'endgame_muller_secrets_pawns'
};

let _cachedBooksIndex = null;
let _cachedBooksRef = null;

function getBooksCacheIndex() {
    const arr = window.CHESS_BOOKS_CACHE;
    if (!Array.isArray(arr) || arr.length === 0) return null;
    if (_cachedBooksIndex && _cachedBooksRef === arr) return _cachedBooksIndex;
    const byId = new Map();
    const byClean = new Map();
    const byTitle = new Map();
    const bySlug = new Map();
    const bySlugNoYear = new Map();
    const nfc = (s) => String(s || '').normalize('NFC').trim().toLowerCase();
    for (const b of arr) {
        if (!b || !b.id) continue;
        const idN = nfc(b.id);
        const cleanN = nfc(b.id.replace(/\.[^/.]+$/, ''));
        if (!byId.has(idN)) byId.set(idN, b);
        if (cleanN && !byClean.has(cleanN)) byClean.set(cleanN, b);
        if (b.title) {
            const tN = nfc(b.title);
            if (tN && !byTitle.has(tN)) byTitle.set(tN, b);
        }
        const sk = slugifyBookKey(b.id, true);
        if (sk && !bySlug.has(sk)) bySlug.set(sk, b);
        const skNy = slugifyBookKey(b.id, false);
        if (skNy && skNy.length >= 10 && !bySlugNoYear.has(skNy)) bySlugNoYear.set(skNy, b);
    }
    _cachedBooksRef = arr;
    _cachedBooksIndex = { byId, byClean, byTitle, bySlug, bySlugNoYear };
    return _cachedBooksIndex;
}

function findCachedBook(bookOrId, fallbackTitle) {
    const idx = getBooksCacheIndex();
    if (!idx) return null;
    const rawId = typeof bookOrId === 'string' ? bookOrId : (bookOrId && bookOrId.id) || '';
    const rawTitle = fallbackTitle || (typeof bookOrId === 'object' && bookOrId && bookOrId.title) || '';
    const nfc = (s) => String(s || '').normalize('NFC').trim().toLowerCase();

    const idNorm = nfc(rawId);
    const aliased = idNorm && BOOK_LEGACY_ALIASES[idNorm] ? nfc(BOOK_LEGACY_ALIASES[idNorm]) : '';
    if (aliased && idx.byId.has(aliased)) return idx.byId.get(aliased);
    if (idNorm && idx.byId.has(idNorm)) return idx.byId.get(idNorm);

    const idClean = nfc(rawId.replace(/\.[^/.]+$/, ''));
    if (idClean && idx.byClean.has(idClean)) return idx.byClean.get(idClean);

    const sk = slugifyBookKey(rawId, true);
    if (sk && idx.bySlug.has(sk)) return idx.bySlug.get(sk);

    const titleNorm = nfc(rawTitle);
    if (titleNorm && titleNorm !== idNorm && idx.byTitle.has(titleNorm)) return idx.byTitle.get(titleNorm);

    const skNy = slugifyBookKey(rawId, false);
    if (skNy && skNy.length >= 12 && idx.bySlugNoYear.has(skNy)) return idx.bySlugNoYear.get(skNy);

    return null;
}
window.findCachedBook = findCachedBook;

function openBookModal(book) {
    if (!book) return;
    const cached = findCachedBook(book);
    if (cached) {
        const hasCorruptTitle = !book.title || book.title === book.id;
        const hasCorruptAuthor = !book.author || book.author === '—' || book.author === book.id;
        book = {
            ...book,
            ...cached,
            id: cached.id || book.id,
            title: hasCorruptTitle ? cached.title : (cached.title || book.title),
            author: hasCorruptAuthor ? cached.author : (cached.author || book.author),
            year: (cached.year && cached.year !== '---') ? cached.year : (book.year || '---'),
            url: cached.url || (cached.inArchive === false ? '' : (book.url || '')),
            inArchive: cached.inArchive !== undefined ? cached.inArchive : book.inArchive,
            format: cached.format || ((book.format && book.format !== '---') ? book.format : 'pdf'),
            formats: cached.formats || book.formats,
            pages: cached.pages || book.pages,
            sizeDisplay: cached.sizeDisplay || book.sizeDisplay,
            sizeRaw: cached.sizeRaw || book.sizeRaw
        };
    } else if (Array.isArray(window.CHESS_BOOKS_CACHE) && window.CHESS_BOOKS_CACHE.length > 0) {
        const rawUrl = String(book.url || '');
        if (!rawUrl || rawUrl.includes('archive.org/download/')) {
            book = { ...book, inArchive: false, url: '' };
        }
    }
    const overlay = ensureBookModalElements();
    overlay.classList.add('active');
    document.body.classList.add('book-modal-open');
    document.body.style.overflow = 'hidden';
    renderModalSkeleton(book);
    loadBookMetadata(book);
}

function closeBookModal() {
    const overlay = document.getElementById('book-detail-overlay');
    if (overlay) overlay.classList.remove('active');
    document.body.classList.remove('book-modal-open');
    const champOverlay = document.getElementById('champion-modal-overlay');
    if (champOverlay && champOverlay.classList.contains('active')) {
        document.body.style.overflow = 'hidden';
        document.body.classList.add('champion-modal-open');
    } else {
        document.body.classList.remove('champion-modal-open');
        document.body.style.overflow = '';
        if (window._pendingAuthorProfileReturn && typeof window.openAuthorProfileModal === 'function') {
            const authorId = window._pendingAuthorProfileReturn;
            window._pendingAuthorProfileReturn = null;
            setTimeout(() => {
                if (typeof window.openAuthorProfileModal === 'function') {
                    window.openAuthorProfileModal(authorId);
                }
            }, 0);
        }
    }
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', ensureBookModalElements);
} else {
    ensureBookModalElements();
}
document.addEventListener('keydown', e => {
    if (e.key === 'Escape' || e.key === 'Esc') {
        const overlay = document.getElementById('book-detail-overlay');
        if (overlay && overlay.classList.contains('active')) {
            closeBookModal();
            e.stopImmediatePropagation();
        }
    }
});

// =============================================
// SKELETON
// =============================================
function formatDescriptionText(text) {
    if (!text) return '';
    return String(text).split(/\n\s*\n/).map(p => {
        const trimmed = p.trim();
        if (!trimmed) return '';
        if (trimmed.startsWith('•') || trimmed.startsWith('-')) {
            return `<div class="bd-p-bullet">${escHtml(trimmed).replace(/\n/g, '<br>')}</div>`;
        }
        return `<p class="bd-p">${escHtml(trimmed).replace(/\n/g, '<br>')}</p>`;
    }).join('');
}

function resolveBookFileName(book) {
    if (!book) return '';
    const found = findCachedBook(book);
    if (found && found.id) {
        return (found.id.normalize ? found.id.normalize('NFC') : found.id);
    }
    const rawId = (typeof book === 'string') ? book : (book.id || '');
    if (!rawId) return '';
    return (typeof rawId === 'string') ? rawId.normalize('NFC') : String(rawId);
}
window.resolveBookFileName = resolveBookFileName;

function getLocalCoverUrl(book, mode = 'nfc') {
    const canon = resolveBookFileName(book);
    let base = canon.replace(/\.[^/.]+$/, '');
    if (mode === 'nfd') {
        base = base.normalize('NFD');
    } else {
        base = base.normalize('NFC');
    }
    return `covers/${encodeURIComponent(base)}.jpg`;
}

function handleCoverImgError(img, bookId, fallbackUrl) {
    if (!img) return;
    const step = parseInt(img.dataset.errStep || '0', 10);

    // Спроба 1: якщо первинний запит був NFC, спробувати версію NFD (корисно для локальних серверів macOS)
    if (step === 0) {
        img.dataset.errStep = '1';
        const nfdUrl = getLocalCoverUrl({ id: bookId }, 'nfd');
        if (img.getAttribute('src') !== nfdUrl) {
            img.src = nfdUrl;
            return;
        }
    }

    // Спроба 2: зовнішня обкладинка з Open Library чи архіву
    if (step <= 1 && fallbackUrl && img.src !== fallbackUrl) {
        img.dataset.errStep = '2';
        img.src = fallbackUrl;
        return;
    }

    // Спроба 3: якщо нічого не спрацювало — плавно показати стильну заглушку
    img.style.display = 'none';
    if (img.nextElementSibling) {
        img.nextElementSibling.style.display = 'flex';
    }
}
window.handleCoverImgError = handleCoverImgError;

function getBookPages(book, meta) {
    if (book && book.pages) return book.pages;
    if (meta && meta.pages) return meta.pages;
    const id = book?.id;
    if (id) {
        const idNfc = (typeof id === 'string') ? id.normalize('NFC') : String(id);
        const idLower = idNfc.toLowerCase();
        if (window.CHESS_PAGE_COUNTS) {
            if (window.CHESS_PAGE_COUNTS[idNfc]) return window.CHESS_PAGE_COUNTS[idNfc];
            if (window.CHESS_PAGE_COUNTS[id]) return window.CHESS_PAGE_COUNTS[id];
            if (window.CHESS_PAGE_COUNTS[idLower]) return window.CHESS_PAGE_COUNTS[idLower];
        }
        if (window.CHESS_DESCRIPTIONS) {
            if (window.CHESS_DESCRIPTIONS[idNfc]?.pages) return window.CHESS_DESCRIPTIONS[idNfc].pages;
            if (window.CHESS_DESCRIPTIONS[id]?.pages) return window.CHESS_DESCRIPTIONS[id].pages;
            if (window.CHESS_DESCRIPTIONS[idLower]?.pages) return window.CHESS_DESCRIPTIONS[idLower].pages;
        }
    }
    return null;
}

async function fetchOnlinePageCount(book) {
    if (!book || !book.title) return null;
    try {
        const cleanTitle = encodeURIComponent(book.title.replace(/[():,\.]/g, ' ').replace(/\s+/g, ' ').trim());
        const cleanAuthor = encodeURIComponent((book.author || '').replace(/[():,\.]/g, ' ').replace(/\s+/g, ' ').trim());
        let q = `intitle:${cleanTitle}`;
        if (cleanAuthor && book.author !== '—') q += `+inauthor:${cleanAuthor}`;
        const res = await fetch(`https://www.googleapis.com/books/v1/volumes?q=${q}&maxResults=2`);
        if (res.ok) {
            const data = await res.json();
            for (const item of (data.items || [])) {
                const pc = item.volumeInfo?.pageCount;
                if (pc && pc > 0) return pc;
            }
        }
    } catch (_) {}
    return null;
}

function checkAndFetchMissingPages(book, knownPages) {
    if (knownPages || getBookPages(book, null)) return;
    fetchOnlinePageCount(book).then(pc => {
        if (pc) {
            if (window.CHESS_PAGE_COUNTS) window.CHESS_PAGE_COUNTS[book.id] = pc;
            const pill = document.getElementById('bd-pages-pill');
            if (pill) {
                pill.textContent = `📖 ${pc} стор.`;
                pill.style.display = 'inline-flex';
            }
        }
    });
}

// =============================================
// SKELETON
// =============================================
function renderModalSkeleton(book) {
    if (!book) return;
    const card = document.getElementById('book-detail-card');
    if (!card) return;
    const format = (book.format || (book.id ? book.id.split('.').pop() : '') || 'pdf').toLowerCase();
    const fmtColor = FORMAT_COLORS[format] || '#888';
    const pages = getBookPages(book, null);
    const coverUrl = getLocalCoverUrl(book, 'nfc');
    card.innerHTML = `
        <button id="book-detail-close">✕</button>
        <div class="bd-top">
            <div class="bd-cover-wrap">
                <img class="bd-cover" id="bd-cover-img"
                     src="${coverUrl}"
                     alt="${escHtml(book.title || book.id || '')}"
                     onerror="handleCoverImgError(this, '${escHtml(book.id || '')}', '')">
                <div class="bd-cover-placeholder" style="display:none">
                    <span class="bd-placeholder-icon">♟</span>
                    <span class="bd-placeholder-text">Пошук обкладинки...</span>
                </div>
            </div>
            <div class="bd-hero">
                <h1 class="bd-title">
                    ${escHtml(book.title || book.id || 'Без назви')}
                    <span class="bd-format-tag" style="background:${fmtColor}">${format.toUpperCase()}</span>
                </h1>
                <p class="bd-author">✍️ ${escHtml(book.author || '—')}</p>
                <div class="bd-meta-row">
                    ${book.year && book.year !== '---' ? `<span class="bd-meta-pill">📅 ${book.year}</span>` : ''}
                    <span class="bd-meta-pill">💾 ${book.sizeDisplay || '—'}</span>
                    <span class="bd-meta-pill">📄 ${format.toUpperCase()}</span>
                    ${pages ? `<span class="bd-meta-pill" id="bd-pages-pill">📖 ${pages} ${(window.i18n && window.i18n.currentLang === 'en' ? 'p.' : 'стор.')}</span>` : `<span class="bd-meta-pill" id="bd-pages-pill" style="display:none"></span>`}
                </div>
                <div class="bd-hero-actions">
                    <button class="bd-btn-read" id="bd-read-btn">
                        <span data-i18n="modal_btn_read_online">${window.i18n ? window.i18n.t('modal_btn_read_online') : '📖 Читати онлайн'}</span>
                    </button>
                    <button class="bd-btn-download" id="bd-download-btn"
                            data-url="${escHtml(book.url || '')}"
                            data-available="${book.inArchive === false && !book.url ? 'false' : 'true'}"
                            data-title="${escHtml(book.title || '')}"
                            data-author="${escHtml(book.author || '')}"
                            data-id="${escHtml(book.id || '')}"
                            data-format="${escHtml(format)}"
                            data-size="${escHtml(book.sizeDisplay || '')}">${window.i18n ? window.i18n.t('modal_btn_download', { size: book.sizeDisplay || (window.i18n.currentLang === 'en' ? 'file' : 'файл') }) : `⬇ Скачати (${book.sizeDisplay || 'файл'})`}</button>
                    ${typeof plGetModalButtonHTML === 'function' ? plGetModalButtonHTML(book) : ''}
                </div>
            </div>
        </div>
        <hr class="bd-divider">
        <div>
            <p class="bd-section-label">${window.i18n ? window.i18n.t('modal_section_about') : 'Про книгу'}</p>
            <div class="bd-skeleton">
                <div class="bd-skeleton-line" style="width:95%"></div>
                <div class="bd-skeleton-line" style="width:85%"></div>
                <div class="bd-skeleton-line" style="width:90%"></div>
                <div class="bd-skeleton-line" style="width:60%"></div>
            </div>
        </div>`;
    const closeBtn = document.getElementById('book-detail-close');
    if (closeBtn) closeBtn.addEventListener('click', closeBookModal);
    const readBtn = document.getElementById('bd-read-btn');
    if (readBtn) readBtn.addEventListener('click', function () { onReadOnlineClick(book); });
    const dlBtn = document.getElementById('bd-download-btn');
    if (dlBtn) dlBtn.addEventListener('click', function () { onDownloadClick(this); });

    // Attach playlist button listener
    if (typeof plAttachModalListeners === 'function') {
        plAttachModalListeners(book);
    }
}

// =============================================
// ЗАВАНТАЖЕННЯ МЕТАДАНИХ
// =============================================
function findDescriptionForBook(book) {
    if (!window.CHESS_DESCRIPTIONS || !book) return null;
    const rawId = (typeof book.id === 'string') ? book.id.normalize('NFC') : (book.id || '');
    if (rawId && window.CHESS_DESCRIPTIONS[rawId]) {
        return window.CHESS_DESCRIPTIONS[rawId];
    }
    const cleanId = rawId.replace(/\.[^/.]+$/, '').trim().toLowerCase();
    const cleanTitle = (book.title || '').normalize('NFC').trim().toLowerCase();
    const cleanAuthor = (book.author || '').normalize('NFC').trim().toLowerCase();

    for (const [key, val] of Object.entries(window.CHESS_DESCRIPTIONS)) {
        const normKey = key.normalize('NFC');
        if (normKey === rawId) return val;
        const baseKey = normKey.replace(/\.[^/.]+$/, '').trim().toLowerCase();
        if (cleanId && baseKey === cleanId) return val;
        if (cleanTitle && cleanTitle !== '---' && baseKey.includes(cleanTitle)) {
            if (!cleanAuthor || cleanAuthor === '—' || baseKey.includes(cleanAuthor)) {
                return val;
            }
        }
    }
    return null;
}

async function loadBookMetadata(book) {
    // 0. Локальна база описів (descriptions.js)
    const localMeta = findDescriptionForBook(book);
    if (localMeta) {
        let resolvedBio = localMeta.authorBio || '';
        if (!resolvedBio && typeof window.resolveAuthorProfile === 'function') {
            const authorProf = window.resolveAuthorProfile(book.author);
            if (authorProf) {
                const isEn = Boolean(window.i18n && window.i18n.currentLang === 'en');
                resolvedBio = (isEn ? authorProf.bio_en : authorProf.bio_uk) || authorProf.bio_uk || authorProf.bio_en || '';
            }
        }
        renderModalFull(book, {
            title: book.title,
            author: book.author,
            year: book.year,
            pages: localMeta.pages || null,
            description: localMeta.bookDescription || localMeta.description || '',
            bookDescription: localMeta.bookDescription || localMeta.description || '',
            authorBio: resolvedBio,
            source: localMeta.source || 'catalog',
            wikiUrl: localMeta.wikiUrl || null
        });
        checkAndFetchMissingPages(book, localMeta.pages);
        return;
    }

    // 1. Кеш Firestore
    let meta = null;
    const firestoreDb = (typeof db !== 'undefined' && db) || window.db || (typeof firebase !== 'undefined' && firebase.apps?.length ? firebase.firestore() : null);
    try {
        if (firestoreDb) {
            const snap = await firestoreDb.collection('book_metadata').doc(safeDocId(book.id)).get();
            if (snap.exists) {
                const data = snap.data();
                const ageDays = (Date.now() - (data.fetchedAt?.toMillis?.() || 0)) / 86400000;
                if (ageDays < CACHE_TTL_DAYS) meta = data;
            }
        }
    } catch (e) { /* firestore не доступний — продовжуємо */ }

    // 2. Якщо кешу немає — скрапимо
    if (!meta) {
        meta = await fetchBookMeta(book);
        if (meta && firestoreDb) {
            try {
                await firestoreDb.collection('book_metadata').doc(safeDocId(book.id)).set(
                    { ...meta, fetchedAt: firebase.firestore.Timestamp.now() },
                    { merge: true }
                );
            } catch (e) { /* тихо */ }
        }
    }

    renderModalFull(book, meta);
    checkAndFetchMissingPages(book, meta?.pages);
}

// =============================================
// ОСНОВНА ЛОГІКА СКРАПІНГУ
// =============================================
async function fetchBookMeta(book) {
    if (isJournalFile(book)) {
        return { title: book.title, author: book.author, year: book.year, coverUrl: null, description: '', subjects: [], source: 'journal' };
    }

    // Отримуємо латинські варіанти для пошуку
    const latinAuthor = getLatinAuthor(book.author);
    const latinTitle  = getLatinTitle(book.title);

    // Паралельно запускаємо кілька стратегій пошуку
    const searches = [
        // 1. Пошук по латинизованому автору + латинізованій назві
        searchOpenLibrary(latinTitle, latinAuthor),
        // 2. Пошук тільки по автору (частіше дає результат)
        searchOpenLibraryByAuthor(latinAuthor, book.year),
    ];

    const results = await Promise.allSettled(searches);
    const candidates = results
        .filter(r => r.status === 'fulfilled' && r.value)
        .map(r => r.value);

    // Вибираємо найкращий результат (той що має обкладинку + ближчий рік)
    const best = pickBestResult(candidates, book);

    if (best) {
        return {
            title: book.title,       // зберігаємо оригінальну назву (кирилиця)
            author: book.author,     // зберігаємо оригінального автора
            year: book.year,
            coverUrl: best.coverUrl,
            description: best.description || '',
            subjects: best.subjects || [],
            openLibraryKey: best.openLibraryKey || null,
            source: 'openlibrary'
        };
    }

    // Нічого не знайдено
    return {
        title: book.title, author: book.author, year: book.year,
        coverUrl: null, description: '', subjects: [], source: 'notfound'
    };
}

// =============================================
// OPEN LIBRARY — ПОШУК
// =============================================
async function searchOpenLibrary(title, author) {
    if (!title && !author) return null;
    try {
        const q = encodeURIComponent(`${title} ${author}`.trim());
        const url = `https://openlibrary.org/search.json?q=${q}&limit=5&fields=key,title,author_name,first_publish_year,cover_i,subject,language`;
        const res = await fetch(url);
        if (!res.ok) return null;
        const data = await res.json();
        if (!data.docs?.length) return null;

        // Вибираємо запис з обкладинкою
        const doc = data.docs.find(d => d.cover_i) || data.docs[0];
        return await enrichOpenLibraryDoc(doc);
    } catch (e) { return null; }
}

async function searchOpenLibraryByAuthor(latinAuthor, year) {
    if (!latinAuthor || latinAuthor.length < 3) return null;
    try {
        // Шукаємо по автору + chess (шахова тематика)
        const q = encodeURIComponent(`${latinAuthor} chess`);
        const url = `https://openlibrary.org/search.json?q=${q}&limit=5&fields=key,title,author_name,first_publish_year,cover_i,subject`;
        const res = await fetch(url);
        if (!res.ok) return null;
        const data = await res.json();
        if (!data.docs?.length) return null;

        // Беремо найближчий рік
        let best = null;
        let bestDiff = Infinity;
        for (const doc of data.docs) {
            if (!doc.cover_i) continue;
            const diff = Math.abs((doc.first_publish_year || 9999) - parseInt(year || 0));
            if (diff < bestDiff) { bestDiff = diff; best = doc; }
        }
        if (!best) best = data.docs.find(d => d.cover_i) || data.docs[0];
        return await enrichOpenLibraryDoc(best);
    } catch (e) { return null; }
}

async function enrichOpenLibraryDoc(doc) {
    if (!doc) return null;

    // Отримуємо опис через Works API
    let description = '';
    if (doc.key) {
        try {
            const wr = await fetch(`https://openlibrary.org${doc.key}.json`);
            if (wr.ok) {
                const work = await wr.json();
                if (work.description) {
                    description = typeof work.description === 'object'
                        ? (work.description.value || '') : String(work.description);
                }
                // Якщо опису немає — беремо excerpts
                if (!description && work.excerpts?.length) {
                    description = work.excerpts[0].excerpt || '';
                }
            }
        } catch (e) { /* пропускаємо */ }
    }

    const coverId = doc.cover_i;
    return {
        coverUrl: coverId ? `https://covers.openlibrary.org/b/id/${coverId}-L.jpg` : null,
        description,
        subjects: (doc.subject || []).slice(0, 10),
        openLibraryKey: doc.key || null,
        olTitle: doc.title,
        olYear: doc.first_publish_year
    };
}

function pickBestResult(candidates, book) {
    if (!candidates.length) return null;
    // Пріоритет: є обкладинка
    const withCover = candidates.filter(c => c.coverUrl);
    if (withCover.length === 0) return candidates[0];
    if (withCover.length === 1) return withCover[0];
    // З кількох — беремо найближчий рік
    const bookYear = parseInt(book.year) || 0;
    return withCover.sort((a, b) =>
        Math.abs((a.olYear || 9999) - bookYear) - Math.abs((b.olYear || 9999) - bookYear)
    )[0];
}

// =============================================
// РЕНДЕР ПОВНОГО МОДАЛУ
// =============================================
function renderModalFull(book, meta) {
    if (!book) return;
    const card = document.getElementById('book-detail-card');
    if (!card) return;

    const format  = (book.format || (book.id ? book.id.split('.').pop() : '') || 'pdf').toLowerCase();
    const fmtColor = FORMAT_COLORS[format] || '#888';
    const title   = escHtml(book.title || book.id || 'Без назви');
    const author  = escHtml(book.author || '—');
    const year    = book.year;
    const desc    = meta?.description || '';
    const subjects = meta?.subjects || [];
    const coverUrl = meta?.coverUrl || null;
    const olKey    = meta?.openLibraryKey || null;
    const source   = meta?.source || 'notfound';
    const isJournal = isJournalFile(book);

    // Обкладинка: спочатку локальна з covers/ (з автоматичною перевіркою NFC/NFD), потім Open Library, потім заглушка
    const localCoverUrl = getLocalCoverUrl(book, 'nfc');
    const fallbackCoverUrl = coverUrl ? escHtml(coverUrl) : '';

    const coverHTML = `
        <img class="bd-cover" id="bd-cover-img" 
             src="${localCoverUrl}" 
             alt="${title}"
             onerror="handleCoverImgError(this, '${escHtml(book.id || '')}', '${fallbackCoverUrl}')"
        ><div class="bd-cover-placeholder" style="display:none">
            <span class="bd-placeholder-icon">♟</span>
            <span class="bd-placeholder-text">Обкладинка<br>не знайдена</span>
        </div>`;

    const isEn = window.i18n && window.i18n.currentLang === 'en';
    const topicsLabel = window.i18n ? window.i18n.t('modal_section_topics') : 'Теми';
    const aboutBookLabel = window.i18n ? window.i18n.t('modal_section_about') : 'Про книгу';
    const aboutAuthorLabel = window.i18n ? window.i18n.t('modal_section_author') : 'Про автора';
    const wikiLabel = window.i18n ? window.i18n.t('modal_wiki_link') : 'Стаття у Вікіпедії';
    const journalLabel = window.i18n ? window.i18n.t('modal_journal_tag') : 'Журнал "64"';

    // Теги
    const subjectsHTML = subjects.length > 0
        ? `<hr class="bd-divider"><div>
               <p class="bd-section-label">${topicsLabel}</p>
               <div class="bd-subjects">
                   ${subjects.map(s => `<span class="bd-subject-chip">🏷️ ${escHtml(s)}</span>`).join('')}
               </div>
           </div>` : '';

    // Мітки
    const sourceMap = { 
        openlibrary: '📖 Open Library', 
        journal_catalog: isEn ? '📰 Chess Catalog' : '📰 Шаховий каталог',
        book_ocr: isEn ? '📄 Book Annotation' : '📄 Анотація з книги',
        wikipedia: isEn ? '🌐 Wikipedia' : '🌐 Вікіпедія',
        author_bio: isEn ? '✍️ Author Biography' : '✍️ Біографія автора',
        smart_summary: isEn ? '♟ Chess Reference' : '♟ Шаховий довідник',
        notfound: isEn ? '📄 File' : '📄 Файл' 
    };
    const sourceLabel = sourceMap[source] || (isEn ? '📄 File' : '📄 Файл');
    const journalBadge = isJournal ? `<span class="bd-meta-pill">📰 ${journalLabel}</span>` : '';

    // Опис книги
    const bookDesc = meta?.bookDescription || meta?.description || '';
    const authorBio = meta?.authorBio || '';

    let bookDescHTML;
    if (bookDesc) {
        bookDescHTML = formatDescriptionText(bookDesc);
    } else if (isJournal) {
        const parts = String(book.id || '').replace(/\.[^/.]+$/, '').split('-');
        const num = parts[2] ? `№${parseInt(parts[2])}` : '';
        const journalDesc = isEn
            ? `Chess magazine «64» — ${parts[1] || ''}, ${num}. Open the file to review contents and game analyses.`
            : `Шаховий журнал «64» — ${parts[1] || ''} рік, ${num}. Відкрийте файл щоб переглянути вміст та аналізи партій.`;
        bookDescHTML = `<p class="bd-p"><span style="opacity:0.65">${journalDesc}</span></p>`;
    } else {
        const descPreparing = window.i18n ? window.i18n.t('modal_desc_preparing') : 'Опис для цієї книги готується. Ви можете завантажити книгу та ознайомитися з її змістом.';
        bookDescHTML = `<p class="bd-p"><span style="opacity:0.55">${descPreparing}</span></p>`;
    }

    const authorBioHTML = authorBio ? `
        <hr class="bd-divider">
        <div class="bd-section">
            <p class="bd-section-label">✍️ ${aboutAuthorLabel}</p>
            <div class="bd-description bd-author-bio">${formatDescriptionText(authorBio)}</div>
        </div>` : '';

    let extBtnHTML = '';
    if (olKey) {
        extBtnHTML = `<a class="bd-btn-openlibrary" href="https://openlibrary.org${olKey}" target="_blank" rel="noopener">🌐 Open Library</a>`;
    }

    const pages = getBookPages(book, meta);
    const pagesSuffix = isEn ? ' p.' : ' стор.';
    const pagesPill = pages ? `<span class="bd-meta-pill" id="bd-pages-pill">📖 ${pages}${pagesSuffix}</span>` : '';
    const sourceDataText = window.i18n ? window.i18n.t('modal_source_data', { source: sourceLabel }) : `Дані: ${sourceLabel}`;

    // Мовна мітка (Language)
    const bookLang = book.lang || (/[а-яёіїєґ]/i.test(book.title || '') ? 'ru' : 'en');
    const langLabel = bookLang === 'ru' ? (isEn ? '🇷🇺 Russian' : '🇷🇺 Мова: Рос.') : (isEn ? '🇬🇧 English' : '🇬🇧 Мова: Англ.');
    const langPill = `<span class="bd-meta-pill bd-lang-badge">${langLabel}</span>`;

    // Кнопки завантаження: якщо у книги є кілька форматів (PDF, EPUB)
    let downloadButtonsHTML = '';
    if (Array.isArray(book.formats) && book.formats.length > 1) {
        // Сортуємо: перевага у PDF, потім EPUB, потім інші
        const order = { pdf: 1, djvu: 2, epub: 3, doc: 4, txt: 5 };
        const sortedFormats = [...book.formats].sort((a, b) => (order[(a.format || '').toLowerCase()] || 99) - (order[(b.format || '').toLowerCase()] || 99));
        
        downloadButtonsHTML = sortedFormats.map((f, fIdx) => {
            const isPrimary = fIdx === 0;
            const btnClass = isPrimary ? 'bd-btn-download' : 'bd-btn-download-secondary';
            const fFormat = (f.format || 'file').toUpperCase();
            const fUrl = f.url || (book.id ? `https://archive.org/download/1971_20260223/${encodeURIComponent(book.id)}` : '');
            const fLabel = `⬇ ${fFormat} (${f.sizeDisplay || '—'})`;
            return `
                <button class="${btnClass} bd-multi-download-btn"
                        data-url="${escHtml(fUrl)}"
                        data-available="true"
                        data-title="${escHtml(book.title || '')}"
                        data-author="${escHtml(book.author || '')}"
                        data-id="${escHtml(book.id || '')}"
                        data-format="${escHtml(f.format || '')}"
                        data-size="${escHtml(f.sizeDisplay || '')}">${fLabel}</button>
            `;
        }).join('');
    } else {
        const isAvailable = !(book.inArchive === false && !book.url);
        const bookUrl = isAvailable ? (book.url || (book.id ? `https://archive.org/download/1971_20260223/${encodeURIComponent(book.id)}` : '')) : '';
        const dlBtnLabel = window.i18n ? window.i18n.t('modal_btn_download', { size: book.sizeDisplay || (isEn ? 'file' : 'файл') }) : `⬇ Скачати (${book.sizeDisplay || 'файл'})`;
        downloadButtonsHTML = `
            <button class="bd-btn-download" id="bd-download-btn"
                    data-url="${escHtml(bookUrl)}"
                    data-available="${isAvailable ? 'true' : 'false'}"
                    data-title="${escHtml(book.title || '')}"
                    data-author="${escHtml(book.author || '')}"
                    data-id="${escHtml(book.id || '')}"
                    data-format="${escHtml(format)}"
                    data-size="${escHtml(book.sizeDisplay || '')}">${dlBtnLabel}</button>
        `;
    }

    const eloPill = `<span class="bd-meta-pill bd-meta-pill-elo elo-badge-${book.eloLevel || 'intermediate'}">⚡ ELO ${book.eloDisplay || '1400–1800'}</span>`;

    card.innerHTML = `
        <button id="book-detail-close">✕</button>
        <div class="bd-top">
            <div class="bd-cover-wrap">${coverHTML}</div>
            <div class="bd-hero">
                <h1 class="bd-title">
                    ${title}
                    <span class="bd-format-tag" style="background:${fmtColor}">${format.toUpperCase()}</span>
                </h1>
                ${(() => {
                    const authorProf = typeof window.resolveAuthorProfile === 'function'
                        ? window.resolveAuthorProfile(book.author)
                        : null;
                    const worldChamp = (typeof window.findWorldChampionByAuthor === 'function')
                        ? (authorProf && authorProf.championId
                            ? window.findWorldChampionByAuthor(authorProf.championId)
                            : window.findWorldChampionByAuthor(book.author))
                        : null;
                    const isEn = Boolean(window.i18n && window.i18n.currentLang === 'en');
                    if (worldChamp && typeof window.openChampionModal === 'function') {
                        const label = isEn ? 'Champion page' : 'Сторінка чемпіона';
                        return `<p class="bd-author">✍️ <button type="button" class="bd-author-link-btn" data-champion-id="${worldChamp.id}">${author} <span class="bd-author-link-pill">👑 ${label}</span></button></p>`;
                    }
                    if (authorProf) {
                        const label = isEn ? 'Author page' : 'Сторінка автора';
                        return `<p class="bd-author">✍️ <button type="button" class="bd-author-link-btn" data-author-id="${authorProf.id.replace(/"/g, '&quot;')}">${author} <span class="bd-author-link-pill">👤 ${label}</span></button></p>`;
                    }
                    return `<p class="bd-author">✍️ ${author}</p>`;
                })()}
                <div class="bd-meta-row">
                    ${year && year !== '---' ? `<span class="bd-meta-pill">📅 ${year}</span>` : ''}
                    <span class="bd-meta-pill">💾 ${book.sizeDisplay || '—'}</span>
                    <span class="bd-meta-pill">📄 ${format.toUpperCase()}</span>
                    <span class="bd-meta-pill" id="bd-dl-count" style="display:none;">📥 —</span>
                    ${eloPill}
                    ${langPill}
                    ${pagesPill}
                    ${journalBadge}
                </div>
                <div class="bd-hero-actions">
                    <button class="bd-btn-read" id="bd-read-btn">
                        <span data-i18n="modal_btn_read_online">${window.i18n ? window.i18n.t('modal_btn_read_online') : '📖 Читати онлайн'}</span>
                    </button>
                    ${downloadButtonsHTML}
                    ${typeof plGetModalButtonHTML === 'function' ? plGetModalButtonHTML(book) : ''}
                    ${extBtnHTML}
                </div>
                ${source !== 'notfound' ? `<p class="bd-source-badge">${sourceDataText}</p>` : ''}
            </div>
        </div>
        <hr class="bd-divider">
        <div class="bd-section">
            <p class="bd-section-label">📖 ${aboutBookLabel}</p>
            <div class="bd-description">${bookDescHTML}</div>
        </div>
        ${authorBioHTML}
        ${subjectsHTML}`;

    const closeBtn = document.getElementById('book-detail-close');
    if (closeBtn) closeBtn.addEventListener('click', closeBookModal);
    const authorLinkBtn = card.querySelector('.bd-author-link-btn');
    if (authorLinkBtn) {
        authorLinkBtn.addEventListener('click', function () {
            const champId = this.getAttribute('data-champion-id');
            const aid = this.getAttribute('data-author-id');
            window._pendingAuthorProfileReturn = null;
            closeBookModal();
            if (champId && typeof window.openChampionModal === 'function') {
                window.openChampionModal(champId);
            } else if (aid && typeof window.openAuthorProfileModal === 'function') {
                window.openAuthorProfileModal(aid);
            }
        });
    }
    const readBtn = card.querySelector('#bd-read-btn');
    if (readBtn) readBtn.addEventListener('click', function () { onReadOnlineClick(book); });
    card.querySelectorAll('#bd-download-btn, .bd-multi-download-btn').forEach(btn => {
        btn.addEventListener('click', function () { onDownloadClick(this); });
    });

    // Attach playlist button listener
    if (typeof plAttachModalListeners === 'function') {
        plAttachModalListeners(book);
    }
}

// =============================================
// АВТО-СКРАПЕР ДЛЯ НОВИХ КНИГ (фон)
// =============================================
async function autoScrapeNewBooks(books) {
    if (!books?.length) return;
    const firestoreDb = (typeof db !== 'undefined' && db) || window.db || (typeof firebase !== 'undefined' && firebase.apps?.length ? firebase.firestore() : null);
    if (!firestoreDb) return;

    let cachedIds = new Set();
    try {
        const snap = await firestoreDb.collection('book_metadata').get();
        snap.forEach(doc => cachedIds.add(doc.id));
    } catch (e) { return; }

    const newBooks = books.filter(b => {
        if (cachedIds.has(safeDocId(b.id))) return false;
        // Якщо вже є локальний детальний опис у descriptions.js — не перевантажуємо мережу
        if (typeof findDescriptionForBook === 'function' && findDescriptionForBook(b)) return false;
        return true;
    });

    if (!newBooks.length) return;
    console.log(`[AutoScrape] Знайдено ${newBooks.length} нових книг без описів — фоновий збір...`);

    for (const book of newBooks) {
        await delay(SCRAPE_DELAY_MS);
        const meta = await fetchBookMeta(book);
        if (meta) {
            try {
                await firestoreDb.collection('book_metadata').doc(safeDocId(book.id)).set(
                    { ...meta, fetchedAt: firebase.firestore.Timestamp.now() },
                    { merge: true }
                );
            } catch (e) { /* тихо */ }
        }
    }
}

// =============================================
// УТИЛІТИ
// =============================================
function isJournalFile(book) {
    if (!book || !book.id) return false;
    return /^64-\d{4}-\d+/.test(String(book.id));
}

function escHtml(str) {
    if (!str) return '';
    return String(str)
        .replace(/&/g, '&amp;').replace(/</g, '&lt;')
        .replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

function safeDocId(id) {
    if (!id) return 'unknown';
    return String(id).replace(/\//g, '__').slice(0, 200);
}

function delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

// =============================================
// СИСТЕМА СПОВІЩЕНЬ (TOAST NOTIFICATIONS)
// =============================================
function showToast(msg, type = 'ok', actionText = null, onAction = null) {
    let tc = document.getElementById('toast-container');
    if (!tc) {
        tc = document.createElement('div');
        tc.id = 'toast-container';
        document.body.appendChild(tc);
    }
    const t = document.createElement('div');
    const isWarn = type === 'warn' || type === 'warning';
    const isError = type === 'error';
    t.className = `toast ${isWarn ? 'toast-warn' : (isError ? 'toast-error' : '')}`.trim();
    const icon = isWarn ? '⚠️' : (isError ? '❌' : '✅');

    let actionHtml = '';
    if (actionText) {
        actionHtml = `<a href="#" class="toast-action-btn">${actionText}</a>`;
    }

    t.innerHTML = `<span class="toast-icon">${icon}</span><span class="toast-msg"><span>${escapeHtmlModal(msg)}</span>${actionHtml}</span>`;
    tc.appendChild(t);

    if (actionText && typeof onAction === 'function') {
        const btn = t.querySelector('.toast-action-btn');
        if (btn) {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                onAction();
            });
        }
    }

    setTimeout(() => {
        t.classList.add('toast-out');
        setTimeout(() => {
            if (t.parentNode) t.parentNode.removeChild(t);
        }, 400);
    }, 4500);
}
window.showToast = showToast;
window.showLibToast = showToast;

function escapeHtmlModal(str) {
    if (!str) return '';
    return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

// =============================================
// ЗАВАНТАЖЕННЯ КНИГИ ТА ОБЛІК УНІКАЛЬНОСТІ
// =============================================
function getCanonicalBookId(titleOrBook, filename) {
    if (typeof titleOrBook === 'object' && titleOrBook !== null) {
        return resolveBookFileName(titleOrBook);
    }
    const raw = filename ? String(filename).replace(/\.[^/.]+$/, '') : (titleOrBook ? String(titleOrBook) : 'unknown_book');
    return String(raw).trim().replace(/[/\\#?%]/g, '_').toLowerCase().slice(0, 120);
}

function getAuthUser() {
    try {
        if (typeof firebase !== 'undefined' && firebase.apps && firebase.apps.length) {
            const u = firebase.auth().currentUser;
            if (u) return u;
        }
    } catch (_) {}
    if (typeof auth !== 'undefined' && auth && auth.currentUser) return auth.currentUser;
    if (window.auth && window.auth.currentUser) return window.auth.currentUser;
    if (typeof currentUser !== 'undefined' && currentUser) return currentUser;
    if (window.currentUser) return window.currentUser;
    return null;
}

async function onDownloadClick(btn) {
    if (!btn) return;
    const user = getAuthUser();

    const isEn = window.i18n && window.i18n.currentLang === 'en';

    if (!user) {
        const msg = isEn ? 'To download a book, please log in to your account!' : 'Щоб завантажити книгу — будь ласка, увійдіть в аккаунт!';
        const onLogin = () => {
            const loginModal = document.getElementById('login-modal');
            if (loginModal && typeof openModal === 'function') {
                openModal(loginModal);
            } else {
                const loginTrigger = document.getElementById('login-trigger');
                if (loginTrigger) {
                    loginTrigger.click();
                } else {
                    window.location.href = 'index.html';
                }
            }
        };
        showToast(msg, 'warn', isEn ? 'Log In 🔑' : 'Увійти 🔑', onLogin);
        return;
    }

    const hasAuthoritativeCache = Array.isArray(window.CHESS_BOOKS_CACHE) && window.CHESS_BOOKS_CACHE.length > 0;
    const cachedEntry = findCachedBook(btn.dataset.id || btn.dataset.filename, btn.dataset.title);
    const isUnverifiedArchiveUrl = hasAuthoritativeCache && !cachedEntry && (!btn.dataset.url || btn.dataset.url.includes('archive.org/download/'));
    if (btn.dataset.available === 'false' || isUnverifiedArchiveUrl || (cachedEntry && cachedEntry.inArchive === false && !cachedEntry.url && !btn.dataset.url)) {
        const notAvailMsg = isEn
            ? 'This book is not in the online archive yet. You can open your local file in the reader.'
            : 'Ця книга ще не завантажена в онлайн-архів. Ви можете відкрити свій файл у читалці.';
        showToast(notAvailMsg, 'warn', isEn ? 'Reader 📖' : 'Читалка 📖', () => {
            const p = new URLSearchParams({
                id: (cachedEntry && cachedEntry.id) || btn.dataset.id || '',
                title: btn.dataset.title || '',
                author: btn.dataset.author || '',
                format: btn.dataset.format || '',
                inArchive: '0'
            });
            window.open(`reader.html?${p.toString()}`, '_blank');
        });
        return;
    }

    let url = '';
    if (cachedEntry && Array.isArray(cachedEntry.formats) && btn.dataset.format) {
        const fmtMatch = cachedEntry.formats.find(f => f && f.format && f.format.toLowerCase() === btn.dataset.format.toLowerCase());
        if (fmtMatch && fmtMatch.url) url = fmtMatch.url;
    }
    if (!url) {
        url = (cachedEntry && cachedEntry.url) || btn.dataset.url || '';
    }
    if (!url) {
        const fallbackFilename = (cachedEntry && cachedEntry.id) || btn.dataset.id || btn.dataset.filename || '';
        if (fallbackFilename) {
            url = `https://archive.org/download/1971_20260223/${encodeURIComponent(fallbackFilename)}`;
        }
    }

    if (url && url.includes('1971_20260223_vol2')) {
        url = url.replace('1971_20260223_vol2', '1971_20260223');
    }

    // Safely encode filename in URL if raw spaces/Cyrillic exist
    if (url && (url.includes(' ') || /[\u0400-\u04FF]/.test(url))) {
        const lastSlash = url.lastIndexOf('/');
        if (lastSlash !== -1) {
            const base = url.substring(0, lastSlash + 1);
            const rawFile = url.substring(lastSlash + 1);
            try {
                url = base + encodeURIComponent(decodeURIComponent(rawFile));
            } catch (e) {
                url = base + encodeURIComponent(rawFile);
            }
        }
    }

    const title = btn.dataset.title || '';
    const author = btn.dataset.author || '';
    const filename = btn.dataset.id || btn.dataset.filename || (url ? decodeURIComponent(url.split('/').pop()) : '');
    const format = btn.dataset.format || (filename || url || '').split('.').pop().toLowerCase() || 'pdf';
    const sizeDisplay = btn.dataset.size || btn.dataset.sizeDisplay || '—';
    const bookDocId = getCanonicalBookId(title, filename);
    const userName = user.displayName || user.email.split('@')[0];
    const now = firebase.firestore.Timestamp.now();

    // 1. Відкриваємо файл для скачування
    if (url) {
        window.open(url, '_blank');
    }

    // 2. Перевіряємо в Firestore, чи це повторне скачування цим користувачем
    try {
        const firestoreDb = (typeof db !== 'undefined' && db) || window.db || (typeof firebase !== 'undefined' && firebase.apps?.length ? firebase.firestore() : null);
        if (!firestoreDb) return;

        const userHistoryRef = firestoreDb.collection('user_downloads').doc(user.uid).collection('history');
        const userBookDocRef = userHistoryRef.doc(bookDocId);

        let isRepeat = false;
        const snap = await userBookDocRef.get();
        if (snap.exists) {
            isRepeat = true;
        } else {
            // Перевіряємо спадкові записи за назвою книги
            const legacyQuery = await userHistoryRef.where('title', '==', title).limit(1).get();
            if (!legacyQuery.empty) {
                isRepeat = true;
            }
        }

        if (isRepeat) {
            await userBookDocRef.set({
                lastDownloadedAt: now,
                repeatCount: firebase.firestore.FieldValue.increment(1)
            }, { merge: true });

            firestoreDb.collection('users').doc(user.uid).set({
                last_active_at: now
            }, { merge: true }).catch(() => {});
            firestoreDb.collection('user_preferences').doc(user.uid).set({
                last_active_at: now
            }, { merge: true }).catch(() => {});

            const repeatMsg = isEn ? '📥 Book downloaded again' : '📥 Книгу завантажено знову (повторне завантаження)';
            const openReaderAction = format === 'djvu'
                ? () => onReadOnlineClick({ id: filename, title, author, format, url })
                : null;
            const actionLabel = format === 'djvu' ? (isEn ? 'Read Online 📖' : 'Читати онлайн 📖') : null;
            if (typeof showLibToast === 'function') showLibToast(repeatMsg, 'ok', actionLabel, openReaderAction);
            else if (typeof showToast === 'function') showToast(repeatMsg, 'ok', actionLabel, openReaderAction);
            return;
        }

        // ✅ ПЕРШЕ (УНІКАЛЬНЕ) СКАЧУВАННЯ:
        const batch = firestoreDb.batch();

        // 1. Глобальний лічильник
        const globalRef = firestoreDb.collection('downloads').doc(bookDocId);
        batch.set(globalRef, {
            title,
            author,
            count: firebase.firestore.FieldValue.increment(1),
            lastUser: userName,
            lastAt: now
        }, { merge: true });

        // 2. Запис в історію користувача
        batch.set(userBookDocRef, {
            title,
            author,
            url,
            id: filename || `${title}.${format}`,
            format,
            sizeDisplay,
            bookId: bookDocId,
            downloadedAt: now,
            lastDownloadedAt: now
        }, { merge: true });

        // 3. Новина для стрічки активності
        const newsRef = firestoreDb.collection('news').doc();
        batch.set(newsRef, {
            text: `📥 ${userName} завантажив "${title}"`,
            text_uk: `📥 ${userName} завантажив "${title}"`,
            text_en: `📥 ${userName} downloaded "${title}"`,
            userName: userName,
            bookTitle: title,
            timestamp: now,
            type: 'download'
        });

        // 4. Оновлюємо лічильник скачувань у профілі користувача
        const userProfileRef = firestoreDb.collection('users').doc(user.uid);
        batch.set(userProfileRef, {
            downloads_count: firebase.firestore.FieldValue.increment(1),
            last_active_at: now
        }, { merge: true });
        const userPrefRef = firestoreDb.collection('user_preferences').doc(user.uid);
        batch.set(userPrefRef, {
            downloads_count: firebase.firestore.FieldValue.increment(1),
            last_active_at: now
        }, { merge: true });

        await batch.commit();

        // 5. Автоматично додаємо до плейлиста "Завантажені"
        if (typeof plAddBookToPlaylist === 'function') {
            plAddBookToPlaylist('downloads', {
                id: bookDocId || filename || `${title}.${format}`,
                title: title,
                author: author,
                format: format,
                sizeDisplay: sizeDisplay,
                url: url
            }).catch(() => {});
        }

        const startMsg = window.i18n ? window.i18n.t('modal_download_success', { title: title || filename }) : `📥 Завантаження розпочато!`;
        const openReaderAction = format === 'djvu'
            ? () => onReadOnlineClick({ id: filename, title, author, format, url })
            : null;
        const actionLabel = format === 'djvu' ? (isEn ? 'Read Online 📖' : 'Читати онлайн 📖') : null;
        if (typeof showLibToast === 'function') showLibToast(startMsg, 'ok', actionLabel, openReaderAction);
        else if (typeof showToast === 'function') showToast(startMsg, 'ok', actionLabel, openReaderAction);

    } catch (e) {
        console.error('Firestore download tracking error:', e);
    }
}

// 7. ОНЛАЙН ЧИТАННЯ КНИГИ
function onReadOnlineClick(book) {
    const user = (typeof firebase !== 'undefined' && firebase.auth) ? firebase.auth().currentUser : null;
    if (!user) {
        const isEn = window.i18n && window.i18n.currentLang === 'en';
        const msg = isEn ? 'Please log in to read books online.' : 'Для читання онлайн увійдіть або зареєструйтесь.';
        if (typeof showLibToast === 'function') showLibToast(msg, 'warn');
        else if (typeof showToast === 'function') showToast(msg, 'warn');
        else alert(msg);

        const loginModal = document.getElementById('login-modal');
        if (loginModal && typeof openModal === 'function') {
            openModal(loginModal);
        } else {
            const loginTrigger = document.getElementById('login-trigger');
            if (loginTrigger) loginTrigger.click();
            else window.location.href = 'index.html?auth=login';
        }
        return;
    }

    const hasAuthoritativeCache = Array.isArray(window.CHESS_BOOKS_CACHE) && window.CHESS_BOOKS_CACHE.length > 0;
    const cached = findCachedBook(book);
    const uid = user.uid;
    const bookId = (cached && cached.id) || book.id || book.title || '';
    const progress = (window.ReadingProgress && typeof window.ReadingProgress.getProgress === 'function')
        ? window.ReadingProgress.getProgress(uid, bookId)
        : null;

    const page = (progress && progress.currentPage) ? progress.currentPage : 1;
    const isUnverifiedArchive = hasAuthoritativeCache && !cached && (!book.url || String(book.url).includes('archive.org/download/'));
    const isOffline = isUnverifiedArchive || (book.inArchive === false && !book.url) || (cached && cached.inArchive === false && !cached.url && !book.url);
    let fileUrl = isOffline ? '' : ((cached && cached.url) || book.url || '');
    if (!isOffline && !fileUrl && bookId) {
        try {
            const raw = decodeURIComponent(bookId);
            fileUrl = `https://archive.org/download/1971_20260223/${encodeURIComponent(raw)}`;
        } catch (_) {
            fileUrl = `https://archive.org/download/1971_20260223/${encodeURIComponent(bookId)}`;
        }
    }
    if (fileUrl && (fileUrl.includes(' ') || /[\u0400-\u04FF]/.test(fileUrl))) {
        const lastSlash = fileUrl.lastIndexOf('/');
        if (lastSlash !== -1) {
            const base = fileUrl.substring(0, lastSlash + 1);
            const rawFile = fileUrl.substring(lastSlash + 1);
            try {
                fileUrl = base + encodeURIComponent(decodeURIComponent(rawFile));
            } catch (e) {
                fileUrl = base + encodeURIComponent(rawFile);
            }
        }
    }
    let format = ((cached && cached.format) || book.format || '').toLowerCase();
    if (!format || format === '---') {
        const ext = (bookId.split('.').pop() || 'pdf').toLowerCase();
        format = ext;
    }
    if (format === 'djv') format = 'djvu';
    const coverUrl = book.coverUrl || '';

    const resolvedPages = getBookPages(book) || book.pages || (cached && cached.pages) || '';

    const params = new URLSearchParams({
        file: fileUrl,
        id: bookId,
        title: book.title || (cached && cached.title) || '',
        author: book.author || (cached && cached.author) || '',
        format: format,
        pages: resolvedPages,
        cover: coverUrl,
        page: page,
        inArchive: isOffline ? '0' : '1'
    });


    window.open(`reader.html?${params.toString()}`, '_blank');
}

window.onDownloadClick = onDownloadClick;
window.handleBookDownload = onDownloadClick;
window.onReadOnlineClick = onReadOnlineClick;
window.getCanonicalBookId = getCanonicalBookId;
window.openBookModal = openBookModal;
window.closeBookModal = closeBookModal;
