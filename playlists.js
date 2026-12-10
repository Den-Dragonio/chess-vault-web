/* ====================================================
   CHESS VAULT — PLAYLISTS MODULE
   - Bookshelf UI on Profile page
   - 1st item: "+ Новий плейлист" translucent card (pixel-perfect rotation)
   - Pinned: "⭐ Улюблені" and "📖 Читати потім"
   - User-created custom playlists
   - Playlist Modal with view / edit mode:
     * Edit button toggles Edit Mode
     * Custom playlists can be deleted or renamed; defaults cannot be deleted
     * Add books via live search over window.CHESS_BOOKS_CACHE
     * Remove books via prominent delete button
   - Synchronous instant load from localStorage + Firestore sync
   ==================================================== */

const PL_DEFAULT_CONFIG = [
    { id: 'favorites',  icon: '⭐', name_uk: 'Улюблені',     name_en: 'Favorites',  isDefault: true, books: [] },
    { id: 'read-later', icon: '📖', name_uk: 'Читати потім', name_en: 'Read Later', isDefault: true, books: [] },
    { id: 'downloads',  icon: '📥', name_uk: 'Завантажені',  name_en: 'Downloaded', isDefault: true, isSystemOnly: true, books: [] }
];

let _plCurrentUid = null;
let _plUserPlaylists = [];
let _plActiveModalPlaylistId = null;
let _plModalIsEditing = false;
const _plSyncPromiseByUid = {};
const _plCloudSyncedUids = new Set();
const _plRealtimeUnsubByUid = {};
const _plSyncStatusByUid = {};

function plSetSyncStatus(uid, state, errorMsg = '') {
    if (!uid || uid === 'guest') return;
    _plSyncStatusByUid[uid] = {
        state,
        error: errorMsg || '',
        updatedAt: Date.now()
    };
    if (document.getElementById('playlists-section')) {
        plUpdateSyncBadgeUI();
    }
}

function plHasUserContent(list) {
    return Array.isArray(list) && list.some(p => !p.isDefault || (Array.isArray(p.books) && p.books.length > 0));
}

function plGetAccountLabel(user) {
    if (!user) return '';
    return user.displayName || (user.email ? user.email.split('@')[0] : '') || (user.uid ? user.uid.slice(0, 6) : '');
}

function plUpdateSyncBadgeUI() {
    const badge = document.getElementById('pl-sync-badge');
    if (!badge) return;
    const u = plGetUser();
    const isEn = plIsEn();
    if (!u || !u.uid) {
        badge.style.display = 'none';
        return;
    }
    badge.style.display = 'inline-flex';
    const st = _plSyncStatusByUid[u.uid] || { state: _plCloudSyncedUids.has(u.uid) ? 'synced' : 'syncing', error: '' };
    const acc = plGetAccountLabel(u);
    badge.classList.remove('is-syncing', 'is-synced', 'is-error');

    if (st.state === 'syncing') {
        badge.classList.add('is-syncing');
        badge.textContent = isEn ? `🔄 Syncing (${acc})...` : `🔄 Синхронізація (${acc})...`;
        badge.title = '';
    } else if (st.state === 'error') {
        badge.classList.add('is-error');
        const shortErr = String(st.error || 'Error').slice(0, 42);
        badge.textContent = isEn ? `⚠️ Sync retry (${shortErr})` : `⚠️ Помилка хмари • Повторити`;
        badge.title = st.error || 'Click to retry Firestore sync';
    } else {
        badge.classList.add('is-synced');
        badge.textContent = isEn ? `☁️ Synced (${acc})` : `☁️ Хмара (${acc})`;
        badge.title = isEn ? 'Click to refresh playlists from cloud' : 'Натисніть, щоб оновити плейлисти з хмари';
    }
}

// Helper to normalize a book identifier for deduplication across local/cloud merge
function plNormalizeBookId(b) {
    if (!b) return '';
    return String(b.id || b.title || '').normalize('NFC').trim().toLowerCase();
}

function plNormalizePlaylistEntry(pl) {
    if (!pl || typeof pl !== 'object') return null;
    if (pl.id === 'watch-later' || pl.id === 'read-later') {
        return {
            ...pl,
            id: 'read-later',
            icon: '📖',
            name_uk: 'Читати потім',
            name_en: 'Read Later',
            isDefault: true,
            name: plIsEn() ? 'Read Later' : 'Читати потім',
            books: Array.isArray(pl.books) ? pl.books : []
        };
    }
    if (pl.id === 'favorites') {
        return {
            ...pl,
            icon: '⭐',
            name_uk: 'Улюблені',
            name_en: 'Favorites',
            isDefault: true,
            name: plIsEn() ? 'Favorites' : 'Улюблені',
            books: Array.isArray(pl.books) ? pl.books : []
        };
    }
    if (pl.id === 'downloads') {
        const books = Array.isArray(pl.books) ? pl.books : [];
        return {
            ...pl,
            id: 'downloads',
            icon: '📥',
            name_uk: 'Завантажені',
            name_en: 'Downloaded',
            isDefault: true,
            isSystemOnly: true,
            name: plIsEn() ? 'Downloaded' : 'Завантажені',
            books,
            downloadCount: Math.max(books.length, pl.downloadCount || 0)
        };
    }
    return {
        ...pl,
        books: Array.isArray(pl.books) ? pl.books : []
    };
}

function plMetaStorageKey(uid) {
    return 'chess_vault_playlists_meta_' + (uid || 'guest');
}

function plLoadMeta(uid) {
    try {
        const raw = localStorage.getItem(plMetaStorageKey(uid));
        if (raw) {
            const parsed = JSON.parse(raw);
            if (parsed && typeof parsed === 'object') {
                return {
                    deletedPlaylistIds: Array.isArray(parsed.deletedPlaylistIds) ? parsed.deletedPlaylistIds : [],
                    deletedBooks: (parsed.deletedBooks && typeof parsed.deletedBooks === 'object') ? parsed.deletedBooks : {}
                };
            }
        }
    } catch (_) {}
    return { deletedPlaylistIds: [], deletedBooks: {} };
}

function plSaveMeta(uid, meta) {
    try {
        localStorage.setItem(plMetaStorageKey(uid), JSON.stringify(meta));
    } catch (_) {}
}

function plRecordDeletedBook(uid, playlistId, normBookId) {
    if (!uid || !playlistId || !normBookId) return;
    const meta = plLoadMeta(uid);
    const list = Array.isArray(meta.deletedBooks[playlistId]) ? meta.deletedBooks[playlistId] : [];
    if (!list.includes(normBookId)) {
        list.push(normBookId);
        if (list.length > 120) list.shift();
        meta.deletedBooks[playlistId] = list;
        plSaveMeta(uid, meta);
    }
}

function plClearDeletedBook(uid, playlistId, normBookId) {
    if (!uid || !playlistId || !normBookId) return;
    const meta = plLoadMeta(uid);
    if (Array.isArray(meta.deletedBooks[playlistId])) {
        meta.deletedBooks[playlistId] = meta.deletedBooks[playlistId].filter(id => id !== normBookId);
        plSaveMeta(uid, meta);
    }
}

function plRecordDeletedPlaylist(uid, playlistId) {
    if (!uid || !playlistId) return;
    const meta = plLoadMeta(uid);
    if (!meta.deletedPlaylistIds.includes(playlistId)) {
        meta.deletedPlaylistIds.push(playlistId);
        if (meta.deletedPlaylistIds.length > 60) meta.deletedPlaylistIds.shift();
        plSaveMeta(uid, meta);
    }
}

// Helper to sort pinned playlists (1. favorites, 2. read-later, 3. downloads, then custom)
function plSortPlaylists(list) {
    const order = { 'favorites': 1, 'read-later': 2, 'downloads': 3 };
    list.sort((a, b) => {
        const orderA = order[a.id] || 999;
        const orderB = order[b.id] || 999;
        if (orderA !== orderB) return orderA - orderB;
        return 0;
    });
    return list;
}

// =============================================
// HELPERS
// =============================================
function plGetDb() {
    return window.db || (typeof db !== 'undefined' ? db : null);
}

function plGetUser() {
    try {
        if (typeof firebase !== 'undefined' && firebase.apps && firebase.apps.length) {
            const u = firebase.auth().currentUser;
            if (u) return u;
        }
    } catch (_) {}
    if (window.auth && window.auth.currentUser) return window.auth.currentUser;
    return null;
}

function plIsEn() {
    return window.i18n && window.i18n.currentLang === 'en';
}

function plEsc(str) {
    if (!str) return '';
    return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

function plStorageKey(uid) {
    return 'chess_vault_playlists_' + (uid || 'guest');
}

function plLoadFromLocalStorage(uid) {
    try {
        const raw = localStorage.getItem(plStorageKey(uid));
        if (raw) {
            let parsed = JSON.parse(raw);
            if (Array.isArray(parsed) && parsed.length > 0) {
                parsed = parsed.map(plNormalizePlaylistEntry).filter(Boolean);
                for (const def of PL_DEFAULT_CONFIG) {
                    if (!parsed.some(p => p.id === def.id)) {
                        parsed.push(JSON.parse(JSON.stringify(def)));
                    }
                }
                return plSortPlaylists(parsed);
            }
        }
    } catch (_) {}
    return JSON.parse(JSON.stringify(PL_DEFAULT_CONFIG));
}

function plSaveToLocalStorage(uid, playlists) {
    try {
        localStorage.setItem(plStorageKey(uid), JSON.stringify(playlists));
    } catch (_) {}
}

function plWithTimeout(promise, ms = 15000) {
    return Promise.race([
        promise,
        new Promise((_, reject) => setTimeout(() => reject(new Error('Firestore timeout')), ms))
    ]);
}

function plMergePlaylists(localList, cloudList, tombstones) {
    const delPlSet = new Set(Array.isArray(tombstones && tombstones.deletedPlaylistIds) ? tombstones.deletedPlaylistIds : []);
    const delBooksObj = (tombstones && tombstones.deletedBooks) || {};

    const normLocal = (localList || []).map(plNormalizePlaylistEntry).filter(Boolean);
    const normCloud = (cloudList || []).map(plNormalizePlaylistEntry).filter(Boolean);

    const localMap = new Map(normLocal.map(p => [p.id, p]));
    const cloudMap = new Map(normCloud.map(p => [p.id, p]));
    const allIds = [];

    for (const def of PL_DEFAULT_CONFIG) allIds.push(def.id);
    for (const p of normCloud) if (!allIds.includes(p.id)) allIds.push(p.id);
    for (const p of normLocal) if (!allIds.includes(p.id)) allIds.push(p.id);

    const merged = [];
    for (const id of allIds) {
        const isDef = PL_DEFAULT_CONFIG.some(d => d.id === id);
        if (!isDef && delPlSet.has(id)) continue;

        const cPl = cloudMap.get(id);
        const lPl = localMap.get(id);
        const delBookSet = new Set(Array.isArray(delBooksObj[id]) ? delBooksObj[id] : []);

        const booksMap = new Map();
        const ingestBook = (b) => {
            const key = plNormalizeBookId(b);
            if (!key || delBookSet.has(key)) return;
            const prev = booksMap.get(key);
            if (!prev || (Number(b.addedAt) || 0) > (Number(prev.addedAt) || 0)) {
                booksMap.set(key, b);
            }
        };

        if (cPl && Array.isArray(cPl.books)) cPl.books.forEach(ingestBook);
        if (lPl && Array.isArray(lPl.books)) lPl.books.forEach(ingestBook);

        const mergedBooks = Array.from(booksMap.values())
            .sort((a, b) => (Number(b.addedAt) || 0) - (Number(a.addedAt) || 0));

        const base = cPl && lPl
            ? ((Number(lPl.updatedAt) || 0) > (Number(cPl.updatedAt) || 0) ? lPl : cPl)
            : (cPl || lPl || PL_DEFAULT_CONFIG.find(d => d.id === id));

        const item = plNormalizePlaylistEntry({
            ...base,
            id,
            books: mergedBooks
        });
        if (id === 'downloads') {
            item.downloadCount = Math.max(
                mergedBooks.length,
                (cPl && cPl.downloadCount) || 0,
                (lPl && lPl.downloadCount) || 0
            );
        }
        merged.push(item);
    }

    plSortPlaylists(merged);

    // Check whether cloud lacks any playlists, books, or deletions that merged has
    let needsCloudPush = false;
    if (normCloud.length === 0) {
        needsCloudPush = merged.some(p => !p.isDefault || (p.books && p.books.length > 0));
    } else if (merged.length !== normCloud.length) {
        needsCloudPush = true;
    } else {
        for (const mPl of merged) {
            const cPl = cloudMap.get(mPl.id);
            if (!cPl) { needsCloudPush = true; break; }
            if ((mPl.name_uk || mPl.name) !== (cPl.name_uk || cPl.name)) { needsCloudPush = true; break; }
            const cIds = new Set((cPl.books || []).map(plNormalizeBookId));
            const mIds = (mPl.books || []).map(plNormalizeBookId);
            if (mIds.length !== cIds.size || mIds.some(bid => !cIds.has(bid))) {
                needsCloudPush = true;
                break;
            }
        }
    }

    return { merged, needsCloudPush };
}

function plApplyCloudSnapshotData(uid, data) {
    if (!uid || !data) return false;
    const localMeta = plLoadMeta(uid);
    const cloudMeta = (data.playlistsTombstones && typeof data.playlistsTombstones === 'object')
        ? data.playlistsTombstones
        : {};

    const combinedDeletedPlaylists = Array.from(new Set([
        ...(localMeta.deletedPlaylistIds || []),
        ...(Array.isArray(cloudMeta.deletedPlaylistIds) ? cloudMeta.deletedPlaylistIds : [])
    ]));
    const combinedDeletedBooks = { ...(cloudMeta.deletedBooks || {}) };
    for (const [plId, list] of Object.entries(localMeta.deletedBooks || {})) {
        const existing = Array.isArray(combinedDeletedBooks[plId]) ? combinedDeletedBooks[plId] : [];
        combinedDeletedBooks[plId] = Array.from(new Set([...existing, ...(Array.isArray(list) ? list : [])]));
    }
    const tombstones = {
        deletedPlaylistIds: combinedDeletedPlaylists,
        deletedBooks: combinedDeletedBooks
    };
    plSaveMeta(uid, tombstones);

    const localList = plLoadFromLocalStorage(uid);
    const guestList = uid !== 'guest' ? plLoadFromLocalStorage('guest') : [];
    const effectiveLocalList = (!plHasUserContent(localList) && plHasUserContent(guestList))
        ? guestList
        : localList;
    const cloudList = Array.isArray(data.playlists) ? data.playlists : [];
    const { merged, needsCloudPush } = plMergePlaylists(effectiveLocalList, cloudList, tombstones);

    _plUserPlaylists = merged;
    _plCurrentUid = uid;
    _plCloudSyncedUids.add(uid);
    plSaveToLocalStorage(uid, _plUserPlaylists);

    if (document.getElementById('playlists-section')) {
        plRenderProfileHTML();
    }
    if (_plActiveModalPlaylistId) {
        const activePl = _plUserPlaylists.find(p => p.id === _plActiveModalPlaylistId);
        if (activePl) plRenderPlaylistModalContent(activePl);
    }
    return needsCloudPush;
}

function plAttachRealtimeListener(uid) {
    const firestore = plGetDb();
    if (!firestore || !uid || uid === 'guest') return;
    if (_plRealtimeUnsubByUid[uid]) return;

    try {
        const docRef = firestore.collection('user_preferences').doc(uid);
        _plRealtimeUnsubByUid[uid] = docRef.onSnapshot((snap) => {
            if (!snap || !snap.exists) return;
            const u = plGetUser();
            if (!u || u.uid !== uid) return;
            if (snap.metadata && snap.metadata.hasPendingWrites) return;
            const data = snap.data();
            if (data && Array.isArray(data.playlists)) {
                plApplyCloudSnapshotData(uid, data);
            }
        }, (err) => {
            console.warn('[Playlists] Realtime listener error:', err && err.message ? err.message : err);
        });
    } catch (_) {}
}

// =============================================
// STATE & SYNC
// =============================================
function plInitForUser(user) {
    const uid = user ? user.uid : 'guest';
    const isSameUser = _plCurrentUid === uid && Array.isArray(_plUserPlaylists) && _plUserPlaylists.length > 0;

    if (!isSameUser) {
        _plCurrentUid = uid;
        _plUserPlaylists = plLoadFromLocalStorage(uid);
        for (const def of PL_DEFAULT_CONFIG) {
            if (!_plUserPlaylists.some(p => p.id === def.id)) {
                _plUserPlaylists.push(JSON.parse(JSON.stringify(def)));
            }
        }
        plSortPlaylists(_plUserPlaylists);
    }

    if (user && user.uid) {
        plAttachRealtimeListener(user.uid);
        if (!_plCloudSyncedUids.has(user.uid)) {
            plSyncFromFirestore(user.uid).catch(() => {});
        }
    }
}

function plIsPermissionDenied(err) {
    if (!err) return false;
    const code = String(err.code || '').toLowerCase();
    const msg = String(err.message || '').toLowerCase();
    return code.includes('permission-denied') || msg.includes('permission') || msg.includes('insufficient permissions');
}

async function plReadFallbackDoc(firestore, uid) {
    try {
        const fbRef = firestore.collection('user_reading').doc(uid).collection('books').doc('__playlists_v1__');
        const snap = await plWithTimeout(fbRef.get(), 15000);
        return (snap && snap.exists) ? (snap.data() || null) : null;
    } catch (_) {
        return null;
    }
}

async function plWriteFallbackDoc(firestore, uid, cleanList) {
    const fbRef = firestore.collection('user_reading').doc(uid).collection('books').doc('__playlists_v1__');
    await plWithTimeout(fbRef.set({
        isSystemPlaylistsMirror: true,
        currentPage: 0,
        playlists: cleanList,
        updatedAt: Date.now()
    }, { merge: true }), 15000);
}

async function plSyncFromFirestore(uid, preloadedData = null, forceServer = false) {
    const firestore = plGetDb();
    if (!firestore || !uid || uid === 'guest') return;

    if (!forceServer && preloadedData && Array.isArray(preloadedData.playlists) && plHasUserContent(preloadedData.playlists)) {
        const needsPush = plApplyCloudSnapshotData(uid, preloadedData);
        plAttachRealtimeListener(uid);
        plSetSyncStatus(uid, 'synced');
        if (needsPush) {
            await plSyncToFirestore(uid);
        }
        return _plUserPlaylists;
    }

    if (_plSyncPromiseByUid[uid] && !forceServer) {
        return _plSyncPromiseByUid[uid];
    }

    _plSyncPromiseByUid[uid] = (async () => {
        plSetSyncStatus(uid, 'syncing');
        try {
            plAttachRealtimeListener(uid);
            const docRef = firestore.collection('user_preferences').doc(uid);
            const fetchDoc = async () => {
                if (forceServer) {
                    try {
                        return await plWithTimeout(docRef.get({ source: 'server' }), 15000);
                    } catch (_) {
                        return await plWithTimeout(docRef.get(), 15000);
                    }
                }
                return await plWithTimeout(docRef.get(), 15000);
            };
            let snap;
            let primaryDenied = false;
            try {
                snap = await fetchDoc();
            } catch (firstErr) {
                if (plIsPermissionDenied(firstErr)) {
                    primaryDenied = true;
                } else {
                    await new Promise(r => setTimeout(r, 1200));
                    try {
                        snap = await fetchDoc();
                    } catch (secondErr) {
                        if (plIsPermissionDenied(secondErr)) primaryDenied = true;
                        else throw secondErr;
                    }
                }
            }

            // Also check mirror doc if primary user_preferences read was denied or had no playlists
            let data = (snap && snap.exists) ? (snap.data() || {}) : null;
            if (primaryDenied || !data || !Array.isArray(data.playlists) || !plHasUserContent(data.playlists)) {
                const mirrorData = await plReadFallbackDoc(firestore, uid);
                if (mirrorData && Array.isArray(mirrorData.playlists) && plHasUserContent(mirrorData.playlists)) {
                    data = mirrorData;
                } else if (primaryDenied && mirrorData === null) {
                    // Check if fallback write works at least or throw permission-denied visibly
                    const hasMirrorAccess = await firestore.collection('user_reading').doc(uid).collection('books').doc('__playlists_v1__').get().then(() => true).catch(() => false);
                    if (!hasMirrorAccess) {
                        const permErr = new Error('Missing or insufficient permissions (user_preferences)');
                        permErr.code = 'permission-denied';
                        throw permErr;
                    }
                }
            }

            if (data) {
                const needsPush = plApplyCloudSnapshotData(uid, data);
                if (needsPush) {
                    const pushed = await plSyncToFirestore(uid);
                    plSetSyncStatus(uid, pushed ? 'synced' : 'error', pushed ? '' : 'permission-denied');
                } else {
                    plSetSyncStatus(uid, 'synced');
                }
                return _plUserPlaylists;
            }

            // Rescue guest local playlists on the same browser if account has no cloud doc yet
            const guestList = plLoadFromLocalStorage('guest');
            if (!plHasUserContent(_plUserPlaylists) && plHasUserContent(guestList)) {
                _plUserPlaylists = plMergePlaylists(guestList, [], plLoadMeta(uid)).merged;
                plSaveToLocalStorage(uid, _plUserPlaylists);
                if (document.getElementById('playlists-section')) {
                    plRenderProfileHTML();
                }
            }

            _plCloudSyncedUids.add(uid);
            if (plHasUserContent(_plUserPlaylists)) {
                const pushed = await plSyncToFirestore(uid);
                plSetSyncStatus(uid, pushed ? 'synced' : 'error', pushed ? '' : 'permission-denied');
            } else {
                plSetSyncStatus(uid, 'synced');
            }
            return _plUserPlaylists;
        } catch (err) {
            const msg = err && (err.code || err.message) ? (err.code || err.message) : String(err);
            console.warn('[Playlists] Firestore sync warning:', msg);
            plSetSyncStatus(uid, 'error', msg);
            return _plUserPlaylists;
        } finally {
            delete _plSyncPromiseByUid[uid];
        }
    })();

    return _plSyncPromiseByUid[uid];
}

async function plForceCloudSync() {
    const u = plGetUser();
    if (!u || !u.uid) {
        plPromptLogin();
        return null;
    }
    const res = await plSyncFromFirestore(u.uid, null, true);
    if (document.getElementById('playlists-section')) {
        plRenderProfileHTML();
    }
    if (typeof showToast === 'function') {
        const st = _plSyncStatusByUid[u.uid];
        const isEn = plIsEn();
        if (st && st.state === 'error') {
            showToast(isEn ? `Sync failed: ${st.error}` : `Помилка синхронізації: ${st.error}`, 'warn');
        } else {
            showToast(isEn ? 'Playlists synced with cloud!' : 'Плейлисти синхронізовано з хмарою!', 'ok');
        }
    }
    return res;
}
window.plForceCloudSync = plForceCloudSync;

async function plSyncToFirestore(uid) {
    const firestore = plGetDb();
    if (!firestore || !uid || uid === 'guest') return false;

    const cleanList = _plUserPlaylists.map(pl => ({
        id: pl.id || 'pl_' + Date.now(),
        icon: pl.icon || '📋',
        name: pl.name || pl.name_uk || 'Плейлист',
        name_uk: pl.name_uk || pl.name || 'Плейлист',
        name_en: pl.name_en || pl.name || 'Playlist',
        isDefault: !!pl.isDefault,
        isSystemOnly: !!pl.isSystemOnly,
        downloadCount: pl.id === 'downloads' ? Math.max((pl.books || []).length, pl.downloadCount || 0) : 0,
        updatedAt: pl.updatedAt || Date.now(),
        books: (pl.books || []).map(b => ({
            id: b.id || '',
            title: b.title || '',
            author: b.author || '',
            format: b.format || 'pdf',
            sizeDisplay: b.sizeDisplay || '—',
            url: b.url || '',
            year: b.year || '---',
            addedAt: b.addedAt || Date.now()
        }))
    }));

    // Keep top-level key strictly 'playlists' so strict Firestore schema rules never reject writes
    const payload = { playlists: cleanList };

    const docRef = firestore.collection('user_preferences').doc(uid);
    try {
        await plWithTimeout(docRef.set(payload, { merge: true }), 15000);
        plSetSyncStatus(uid, 'synced');
        return true;
    } catch (err) {
        if (plIsPermissionDenied(err)) {
            try {
                await plWriteFallbackDoc(firestore, uid, cleanList);
                plSetSyncStatus(uid, 'synced');
                return true;
            } catch (fbErr) {
                const msg = fbErr && (fbErr.code || fbErr.message) ? (fbErr.code || fbErr.message) : String(fbErr);
                console.warn('[Playlists] Firestore fallback save error:', msg);
                plSetSyncStatus(uid, 'error', msg);
                return false;
            }
        }
        try {
            await new Promise(r => setTimeout(r, 1200));
            await plWithTimeout(docRef.set(payload, { merge: true }), 15000);
            plSetSyncStatus(uid, 'synced');
            return true;
        } catch (retryErr) {
            if (plIsPermissionDenied(retryErr)) {
                try {
                    await plWriteFallbackDoc(firestore, uid, cleanList);
                    plSetSyncStatus(uid, 'synced');
                    return true;
                } catch (_) {}
            }
            const msg = retryErr && (retryErr.code || retryErr.message) ? (retryErr.code || retryErr.message) : String(retryErr);
            console.warn('[Playlists] Firestore save error:', msg);
            plSetSyncStatus(uid, 'error', msg);
            return false;
        }
    }
}

function plGetPlaylists() {
    const u = plGetUser();
    const expectedUid = u ? u.uid : 'guest';
    if (!_plUserPlaylists || _plUserPlaylists.length === 0 || _plCurrentUid !== expectedUid) {
        plInitForUser(u);
    }
    return _plUserPlaylists;
}

// =============================================
// CRUD
// =============================================
async function plAddBookToPlaylist(playlistId, book) {
    const u = plGetUser();
    if (!u) {
        plPromptLogin();
        return false;
    }
    if (_plCurrentUid !== u.uid) {
        plInitForUser(u);
    }

    const playlists = plGetPlaylists();
    const pl = playlists.find(p => p.id === playlistId);
    if (!pl) return false;

    if (!pl.books) pl.books = [];
    const bookId = (book.id || book.title || '').trim().toLowerCase();
    const exists = pl.books.some(b => (b.id || b.title || '').trim().toLowerCase() === bookId);
    if (exists) return false;

    pl.books.unshift({
        id: book.id || '',
        title: book.title || book.id || 'Без назви',
        author: book.author || '—',
        format: (book.format || 'pdf').toLowerCase(),
        sizeDisplay: book.sizeDisplay || '—',
        url: book.url || '',
        year: book.year || '---',
        addedAt: Date.now()
    });
    pl.updatedAt = Date.now();
    plClearDeletedBook(u.uid, playlistId, bookId);

    plSaveToLocalStorage(u.uid, playlists);
    plSyncToFirestore(u.uid).catch(() => {});

    if (_plActiveModalPlaylistId === playlistId) {
        plRenderPlaylistModalContent(pl);
    }
    plRenderProfileHTML();
    return true;
}

async function plSyncDownloadsFromList(booksList) {
    if (!Array.isArray(booksList)) return;
    const u = plGetUser();
    const uid = u ? u.uid : 'guest';

    // Critical race guard: wait until initial cloud playlist fetch has completed before updating & writing
    if (u && u.uid && !_plCloudSyncedUids.has(u.uid)) {
        await plSyncFromFirestore(u.uid);
    }

    const playlists = plGetPlaylists();
    let pl = playlists.find(p => p.id === 'downloads');
    if (!pl) {
        pl = { id: 'downloads', icon: '📥', name_uk: 'Завантажені', name_en: 'Downloaded', isDefault: true, isSystemOnly: true, books: [] };
        playlists.push(pl);
    }

    const mapped = booksList.map(item => ({
        id: item.id || item.bookId || item.title,
        title: item.title || item.id || '—',
        author: item.author || '—',
        format: (item.format || 'pdf').toLowerCase(),
        sizeDisplay: item.sizeDisplay || '—',
        url: item.url || '',
        year: item.year || '---',
        addedAt: item.lastDownloadedAt?.toMillis?.() || item.downloadedAt?.toMillis?.() || Date.now()
    })).filter(b => b.id);

    const existingMap = new Map((pl.books || []).map(b => [plNormalizeBookId(b), b]));
    let addedNew = false;
    for (const item of mapped) {
        const k = plNormalizeBookId(item);
        if (k && !existingMap.has(k)) {
            existingMap.set(k, item);
            addedNew = true;
        }
    }

    const mergedDlBooks = Array.from(existingMap.values())
        .sort((a, b) => (Number(b.addedAt) || 0) - (Number(a.addedAt) || 0));
    const nextCount = Math.max(mergedDlBooks.length, mapped.length, pl.downloadCount || 0);
    const prevCount = pl.downloadCount || (pl.books || []).length;
    const changed = addedNew || nextCount !== prevCount;

    pl.books = mergedDlBooks;
    pl.downloadCount = nextCount;
    if (changed) pl.updatedAt = Date.now();

    plSaveToLocalStorage(uid, playlists);
    if (changed && u && _plCloudSyncedUids.has(u.uid)) {
        await plSyncToFirestore(u.uid).catch(() => {});
    }
    if (document.getElementById('playlists-section')) {
        plRenderProfileHTML();
    }
}
window.plSyncDownloadsFromList = plSyncDownloadsFromList;

async function plRemoveBookFromPlaylist(playlistId, bookId) {
    const u = plGetUser();
    const playlists = plGetPlaylists();
    const pl = playlists.find(p => p.id === playlistId);
    if (!pl || !pl.books) return;

    const bId = String(bookId).normalize('NFC').trim().toLowerCase();
    pl.books = pl.books.filter(b => plNormalizeBookId(b) !== bId);
    pl.updatedAt = Date.now();

    const uid = u ? u.uid : 'guest';
    plRecordDeletedBook(uid, playlistId, bId);
    plSaveToLocalStorage(uid, playlists);
    if (u) plSyncToFirestore(u.uid).catch(() => {});

    if (_plActiveModalPlaylistId === playlistId) {
        plRenderPlaylistModalContent(pl);
    }
    plRenderProfileHTML();
}

async function plCreateCustomPlaylist(name, icon = '📋') {
    const u = plGetUser();
    if (!u) {
        plPromptLogin();
        return null;
    }

    const trimmed = (name || '').trim();
    if (!trimmed) return null;

    const newId = 'custom_' + Date.now() + '_' + Math.random().toString(36).substr(2, 5);
    const newPl = {
        id: newId,
        icon: icon || '📋',
        name: trimmed,
        name_uk: trimmed,
        name_en: trimmed,
        isDefault: false,
        updatedAt: Date.now(),
        books: []
    };

    _plUserPlaylists.push(newPl);
    plSaveToLocalStorage(u.uid, _plUserPlaylists);
    plSyncToFirestore(u.uid).catch(() => {});
    return newId;
}

async function plRenamePlaylist(playlistId, newName) {
    const u = plGetUser();
    const playlists = plGetPlaylists();
    const pl = playlists.find(p => p.id === playlistId);
    if (!pl || pl.isDefault) return;

    const trimmed = (newName || '').trim();
    if (!trimmed) return;

    pl.name = trimmed;
    pl.name_uk = trimmed;
    pl.name_en = trimmed;
    pl.updatedAt = Date.now();

    const uid = u ? u.uid : 'guest';
    plSaveToLocalStorage(uid, playlists);
    if (u) plSyncToFirestore(u.uid).catch(() => {});

    if (_plActiveModalPlaylistId === playlistId) {
        plRenderPlaylistModalContent(pl);
    }
    plRenderProfileHTML();
}

async function plDeletePlaylist(playlistId) {
    const u = plGetUser();
    let playlists = plGetPlaylists();
    const pl = playlists.find(p => p.id === playlistId);
    if (!pl || pl.isDefault) return;

    _plUserPlaylists = playlists.filter(p => p.id !== playlistId);
    const uid = u ? u.uid : 'guest';
    plRecordDeletedPlaylist(uid, playlistId);
    plSaveToLocalStorage(uid, _plUserPlaylists);
    if (u) plSyncToFirestore(u.uid).catch(() => {});

    plClosePlaylistModal();
    plRenderProfileHTML();
}

function plPromptLogin() {
    const isEn = plIsEn();
    const msg = isEn ? 'Please log in to save books to playlists!' : 'Будь ласка, увійдіть в аккаунт, щоб зберігати книги в плейлисти!';
    if (typeof showToast === 'function') {
        showToast(msg, 'warn');
    } else {
        alert(msg);
    }
    const loginTrigger = document.getElementById('login-trigger');
    if (loginTrigger) {
        loginTrigger.click();
    }
}

// =============================================
// BOOKSHELF UI RENDERING (PROFILE PAGE)
// =============================================
function plRenderProfileSection(optionalUser, preloadedPrefData = null) {
    const user = optionalUser || plGetUser();
    plInitForUser(user);
    if (user && user.uid && preloadedPrefData) {
        plSyncFromFirestore(user.uid, preloadedPrefData).catch(() => {});
    }
    plRenderProfileHTML();
}

function plRenderProfileHTML() {
    const container = document.getElementById('playlists-section');
    if (!container) return;

    const isEn = plIsEn();
    const titleText = isEn ? '📚 My Book Playlists' : '📚 Мої плейлисти';
    const subtitleText = isEn
        ? '💡 Click a playlist to view its books or manage your collection'
        : '💡 Натисніть на плейлист, щоб відкрити список книг або налаштувати підбірку';
    const newPlaylistText = isEn ? 'New Playlist' : 'Новий плейлист';

    const playlists = plGetPlaylists();

    let html = `
        <div class="pl-shelf-header">
            <div>
                <h2 class="pl-shelf-title">${titleText}</h2>
                <p class="pl-shelf-subtitle">${subtitleText}</p>
            </div>
            <button type="button" class="pl-sync-badge" id="pl-sync-badge" onclick="plForceCloudSync()" style="display:none;"></button>
        </div>

        <div class="pl-shelf-wrapper">
            <div class="pl-shelf-grid">
                <!-- 1. ПЕРША ЗЛІВА: НАПІВПРОЗОРА КАРТКА "+ НОВИЙ ПЛЕЙЛИСТ" -->
                <div class="pl-shelf-card pl-card-create" id="pl-shelf-card-create" title="${isEn ? 'Create new playlist' : 'Створити новий плейлист'}">
                    <div class="pl-create-icon-wrap">
                        <span class="pl-create-plus-icon"></span>
                    </div>
                    <span class="pl-create-label">${newPlaylistText}</span>
                </div>
    `;

    // 2. Закріплені ("Улюблені", "Читати потім") та кастомні плейлисти
    for (const pl of playlists) {
        const displayName = isEn ? (pl.name_en || pl.name) : (pl.name_uk || pl.name);
        const bookCount = pl.id === 'downloads'
            ? Math.max((pl.books || []).length, pl.downloadCount || 0)
            : (pl.books || []).length;
        const booksWord = isEn
            ? (bookCount === 1 ? 'book' : 'books')
            : (bookCount === 1 ? 'книга' : (bookCount >= 2 && bookCount <= 4 ? 'книги' : 'книг'));
        const isPinned = !!pl.isDefault;

        html += `
            <div class="pl-shelf-card ${isPinned ? 'pl-card-pinned' : 'pl-card-custom'}" data-pl-id="${plEsc(pl.id)}">
                ${isPinned ? `
                    <span class="pl-card-pin-badge" title="${isEn ? 'Pinned playlist' : 'Закріплений плейлист'}">📌</span>
                ` : ''}
                <div class="pl-card-icon">${pl.icon || '📋'}</div>
                <div class="pl-card-name" title="${plEsc(displayName)}">${plEsc(displayName)}</div>
                <div class="pl-card-count">${bookCount} ${booksWord}</div>
            </div>
        `;
    }

    html += `
            </div>
        </div>
    `;

    container.innerHTML = html;

    const shelfGrid = container.querySelector('.pl-shelf-grid');
    if (shelfGrid && !shelfGrid.dataset.scrollBound) {
        shelfGrid.dataset.scrollBound = '1';
        shelfGrid.addEventListener('wheel', (e) => {
            if (shelfGrid.scrollWidth <= shelfGrid.clientWidth + 2) return;
            if (Math.abs(e.deltaY) >= Math.abs(e.deltaX)) {
                e.preventDefault();
                shelfGrid.scrollLeft += e.deltaY;
            }
        }, { passive: false });
        let dragging = false;
        let startX = 0;
        let startLeft = 0;
        shelfGrid.addEventListener('pointerdown', (e) => {
            if (e.pointerType === 'mouse' && e.button !== 0) return;
            if (e.target.closest('.pl-shelf-card')) {
                dragging = true;
                startX = e.clientX;
                startLeft = shelfGrid.scrollLeft;
            }
        });
        shelfGrid.addEventListener('pointermove', (e) => {
            if (!dragging) return;
            const dx = e.clientX - startX;
            if (Math.abs(dx) > 4) {
                shelfGrid.scrollLeft = startLeft - dx;
            }
        });
        const stopDrag = () => { dragging = false; };
        shelfGrid.addEventListener('pointerup', stopDrag);
        shelfGrid.addEventListener('pointercancel', stopDrag);
        shelfGrid.addEventListener('pointerleave', stopDrag);
    }

    // Listeners: Create
    const createCard = document.getElementById('pl-shelf-card-create');
    if (createCard) createCard.onclick = plShowCreateDialog;

    // Listeners: Open playlist modal
    container.querySelectorAll('.pl-shelf-card:not(.pl-card-create)').forEach(card => {
        card.onclick = () => {
            const plId = card.dataset.plId;
            _plModalIsEditing = false;
            plOpenPlaylistModal(plId);
        };
    });

    plUpdateSyncBadgeUI();
}

// =============================================
// PLAYLIST BOOKS MODAL (WITH EDIT & ADD MODE)
// =============================================
function plModalKeyHandler(e) {
    if (e.key === 'Escape' || e.key === 'Esc' || e.keyCode === 27) {
        const inputModal = document.getElementById('pl-input-modal-overlay');
        if (inputModal) return;
        const bookModal = document.getElementById('book-detail-overlay');
        if (bookModal && bookModal.classList.contains('active')) return;
        plClosePlaylistModal();
    }
}

function plOpenPlaylistModal(playlistId) {
    const pl = plGetPlaylists().find(p => p.id === playlistId);
    if (!pl) return;
    _plActiveModalPlaylistId = playlistId;

    let overlay = document.getElementById('pl-books-modal-overlay');
    if (!overlay) {
        overlay = document.createElement('div');
        overlay.id = 'pl-books-modal-overlay';
        overlay.className = 'pl-modal-overlay';
        document.body.appendChild(overlay);
    }

    overlay.innerHTML = '';
    const card = document.createElement('div');
    card.className = 'pl-modal-card pl-modal-card-enter';
    overlay.appendChild(card);

    overlay.style.display = 'flex';
    plRenderPlaylistModalContent(pl);

    overlay.onclick = (e) => {
        if (e.target === overlay) plClosePlaylistModal();
    };

    document.removeEventListener('keydown', plModalKeyHandler);
    document.addEventListener('keydown', plModalKeyHandler);
}

function plClosePlaylistModal() {
    const overlay = document.getElementById('pl-books-modal-overlay');
    if (overlay) overlay.style.display = 'none';
    _plActiveModalPlaylistId = null;
    _plModalIsEditing = false;
    document.removeEventListener('keydown', plModalKeyHandler);
}

function plRenderPlaylistModalContent(pl) {
    const overlay = document.getElementById('pl-books-modal-overlay');
    if (!overlay) return;

    const isEn = plIsEn();
    const displayName = isEn ? (pl.name_en || pl.name) : (pl.name_uk || pl.name);
    const books = pl.books || [];
    const booksWord = isEn
        ? (books.length === 1 ? 'book' : 'books')
        : (books.length === 1 ? 'книга' : (books.length >= 2 && books.length <= 4 ? 'книги' : 'книг'));
    const isDefault = !!pl.isDefault;
    const isEditing = _plModalIsEditing;

    // Add Book block (only visible in edit mode)
    let addBookHTML = '';
    if (isEditing) {
        if (pl.isSystemOnly || pl.id === 'downloads') {
            addBookHTML = `
                <div class="pl-modal-add-box" style="padding: 12px 16px; background: rgba(0,0,0,0.03); border-radius: 14px; text-align: center; color: #64748b; font-size: 0.9rem;">
                    📥 ${isEn ? 'Books are added to this collection automatically when you download them.' : 'Книги додаються до цієї колекції автоматично при завантаженні.'}
                </div>
            `;
        } else {
            addBookHTML = `
                <div class="pl-modal-add-box">
                    <div class="pl-modal-add-input-wrap">
                        <span class="pl-modal-search-icon">🔍</span>
                        <input type="text" id="pl-modal-search-input" class="pl-modal-search-field"
                               placeholder="${isEn ? 'Search by title or author to add book...' : 'Почніть вводити назву або автора книги для додавання...'}" autocomplete="off">
                    </div>
                    <div id="pl-modal-search-dropdown" class="pl-modal-search-dropdown" style="display:none;"></div>
                </div>
            `;
        }
    }

    // Books list
    let booksHtml = '';
    if (books.length === 0) {
        booksHtml = `
            <div class="pl-modal-empty">
                <span class="pl-modal-empty-icon">📭</span>
                <p class="pl-modal-empty-text">${isEn ? 'No books in this playlist yet.' : 'У цьому плейлисті ще немає книг.'}</p>
                <p class="pl-modal-empty-sub">${isEn ? 'Click "Edit" above to search and add books directly here, or use "Add to Playlist" on any book card!' : 'Натисніть кнопку «Редагувати» вгорі, щоб знайти та додати книги, або тисніть «Додати в плейлист» у модалці книги!'}</p>
            </div>
        `;
    } else {
        booksHtml = `<div class="pl-modal-books-list">`;
        for (const book of books) {
            const format = (book.format || 'pdf').toUpperCase();
            const safeBookId = plEsc(book.id || book.title || '');
            booksHtml += `
                <div class="pl-modal-book-row ${isEditing ? 'pl-modal-row-editing' : ''}" data-book-id="${safeBookId}">
                    <div class="pl-modal-book-info" data-book-data="${plEsc(JSON.stringify(book))}">
                        <div class="pl-modal-book-title-wrap">
                            <span class="pl-modal-book-title">📖 ${plEsc(book.title || book.id || '—')}</span>
                            <span class="pl-modal-book-badge">${format}</span>
                        </div>
                        <div class="pl-modal-book-meta">
                            <span class="pl-modal-book-author">✍️ ${plEsc(book.author || '—')}</span>
                            ${book.year && book.year !== '---' ? `<span class="pl-modal-book-year">📅 ${plEsc(book.year)}</span>` : ''}
                            <span class="pl-modal-book-size">💾 ${plEsc(book.sizeDisplay || '—')}</span>
                        </div>
                    </div>
                    ${isEditing ? `
                        <div class="pl-modal-book-actions">
                            <button type="button" class="pl-modal-book-remove pl-remove-active" data-pl-id="${plEsc(pl.id)}" data-book-id="${safeBookId}" title="${isEn ? 'Remove from playlist' : 'Видалити з плейлиста'}">✕ ${isEn ? 'Remove' : 'Видалити'}</button>
                        </div>
                    ` : ''}
                </div>
            `;
        }
        booksHtml += `</div>`;
    }

    let card = overlay.querySelector('.pl-modal-card');
    if (!card) {
        card = document.createElement('div');
        card.className = 'pl-modal-card';
        overlay.appendChild(card);
    }
    card.classList.remove('pl-modal-card-enter');

    card.innerHTML = `
        <div class="pl-modal-header">
            <div class="pl-modal-header-left">
                <span class="pl-modal-icon">${pl.icon || '📋'}</span>
                <div>
                    ${isEditing && !isDefault ? `
                        <div class="pl-modal-rename-wrap">
                            <input type="text" id="pl-modal-rename-input" class="pl-modal-rename-field" value="${plEsc(displayName)}" maxlength="40">
                            <button type="button" id="pl-modal-rename-save-btn" class="pl-modal-rename-save">💾</button>
                        </div>
                    ` : `
                        <h3 class="pl-modal-title">${plEsc(displayName)}</h3>
                    `}
                    <span class="pl-modal-count-badge">${books.length} ${booksWord}</span>
                </div>
            </div>
            <div class="pl-modal-header-actions">
                <!-- Кнопка Редагувати (показується тільки у режимі перегляду) -->
                ${!isEditing ? `
                    <button type="button" class="pl-modal-tool-btn" id="pl-modal-edit-btn" title="${isEn ? 'Edit' : 'Редагувати'}">
                        ✏️ ${isEn ? 'Edit' : 'Редагувати'}
                    </button>
                ` : ''}
                <!-- Кнопка Видалити (ТІЛЬКИ для кастомних, заборонено для "Улюблені" та "Читати потім") -->
                ${!isDefault ? `
                    <button type="button" class="pl-modal-tool-btn pl-modal-tool-danger" id="pl-modal-delete-btn" title="${isEn ? 'Delete playlist' : 'Видалити плейлист'}">
                        🗑️ ${isEn ? 'Delete' : 'Видалити'}
                    </button>
                ` : ''}
                <button type="button" class="pl-modal-close-btn" id="pl-modal-close" title="${isEn ? 'Close' : 'Закрити'}">✕</button>
            </div>
        </div>

        <div class="pl-modal-body">
            ${addBookHTML}
            ${booksHtml}
        </div>
    `;

    // Modal Close
    document.getElementById('pl-modal-close').onclick = plClosePlaylistModal;

    // Edit Toggle
    const editBtn = document.getElementById('pl-modal-edit-btn');
    if (editBtn) {
        editBtn.onclick = () => {
            _plModalIsEditing = !_plModalIsEditing;
            plRenderPlaylistModalContent(pl);
        };
    }

    // Delete Button (custom playlists only)
    const deleteBtn = document.getElementById('pl-modal-delete-btn');
    if (deleteBtn && !isDefault) {
        deleteBtn.onclick = () => plShowDeleteConfirm(pl.id);
    }

    // Rename Save
    const renameSaveBtn = document.getElementById('pl-modal-rename-save-btn');
    if (renameSaveBtn) {
        renameSaveBtn.onclick = async () => {
            const renameInput = document.getElementById('pl-modal-rename-input');
            if (renameInput && renameInput.value.trim()) {
                await plRenamePlaylist(pl.id, renameInput.value.trim());
                if (typeof showToast === 'function') {
                    showToast(isEn ? 'Playlist renamed!' : 'Плейлист перейменовано!', 'ok');
                }
            }
        };
    }

    // Setup live search for adding books in Edit mode
    if (isEditing) {
        plSetupModalBookSearch(pl);
    }

    // Book click in non-edit mode -> open book detail modal
    overlay.querySelectorAll('.pl-modal-book-info').forEach(info => {
        info.onclick = () => {
            if (_plModalIsEditing) return;
            try {
                const bookData = JSON.parse(info.dataset.bookData);
                if (typeof openBookModal === 'function') {
                    openBookModal(bookData);
                } else if (typeof openBookModalFromData === 'function') {
                    openBookModalFromData(bookData);
                }
            } catch (_) {}
        };
    });

    // Remove book click
    overlay.querySelectorAll('.pl-modal-book-remove').forEach(btn => {
        btn.onclick = async (e) => {
            e.stopPropagation();
            const plId = btn.dataset.plId;
            const bookId = btn.dataset.bookId;
            await plRemoveBookFromPlaylist(plId, bookId);
            if (typeof showToast === 'function') {
                showToast(isEn ? 'Book removed' : 'Книгу видалено', 'ok');
            }
        };
    });
}

function plSetupModalBookSearch(pl) {
    const input = document.getElementById('pl-modal-search-input');
    const dropdown = document.getElementById('pl-modal-search-dropdown');
    if (!input || !dropdown) return;

    const allBooks = (window.CHESS_BOOKS_CACHE && Array.isArray(window.CHESS_BOOKS_CACHE)) ? window.CHESS_BOOKS_CACHE : [];
    const isEn = plIsEn();

    input.oninput = () => {
        const query = (input.value || '').trim().toLowerCase();
        if (query.length < 2) {
            dropdown.style.display = 'none';
            dropdown.innerHTML = '';
            return;
        }

        const currentBookIds = new Set((pl.books || []).map(b => (b.id || b.title || '').trim().toLowerCase()));

        // Filter books
        const matches = [];
        for (const b of allBooks) {
            const title = (b.title || b.id || '').toLowerCase();
            const author = (b.author || '').toLowerCase();
            if (title.includes(query) || author.includes(query)) {
                matches.push(b);
                if (matches.length >= 8) break;
            }
        }

        if (matches.length === 0) {
            dropdown.innerHTML = `<div class="pl-search-no-res">${isEn ? 'No books found' : 'Книг не знайдено'}</div>`;
            dropdown.style.display = 'block';
            return;
        }

        let resHtml = '';
        for (const b of matches) {
            const bId = (b.id || b.title || '').trim().toLowerCase();
            const alreadyIn = currentBookIds.has(bId);
            const format = (b.format || 'pdf').toUpperCase();

            resHtml += `
                <div class="pl-search-item ${alreadyIn ? 'pl-search-item-added' : ''}" data-book-json="${plEsc(JSON.stringify(b))}">
                    <div class="pl-search-item-info">
                        <span class="pl-search-item-title">📖 ${plEsc(b.title || b.id || '—')}</span>
                        <span class="pl-search-item-author">${plEsc(b.author || '—')} (${format})</span>
                    </div>
                    <div class="pl-search-item-action">
                        ${alreadyIn ? `
                            <span class="pl-search-added-badge">✓ ${isEn ? 'In playlist' : 'У списку'}</span>
                        ` : `
                            <button type="button" class="pl-search-add-btn">+ ${isEn ? 'Add' : 'Додати'}</button>
                        `}
                    </div>
                </div>
            `;
        }
        dropdown.innerHTML = resHtml;
        dropdown.style.display = 'block';

        // Attach clicks
        dropdown.querySelectorAll('.pl-search-add-btn').forEach(btn => {
            btn.onclick = async (e) => {
                e.stopPropagation();
                const item = btn.closest('.pl-search-item');
                try {
                    const bookData = JSON.parse(item.dataset.bookJson);
                    const added = await plAddBookToPlaylist(pl.id, bookData);
                    if (added) {
                        if (typeof showToast === 'function') {
                            showToast(isEn ? `Added "${bookData.title}"!` : `Додано "${bookData.title}"!`, 'ok');
                        }
                    }
                } catch (_) {}
            };
        });
    };

    // Close dropdown on click outside
    document.addEventListener('click', function _closeSearchDropdown(e) {
        if (!input.contains(e.target) && !dropdown.contains(e.target)) {
            dropdown.style.display = 'none';
        }
    });
}

// =============================================
// DIALOGS
// =============================================
function plShowCreateDialog() {
    const isEn = plIsEn();
    plShowInputModal({
        title: isEn ? 'Create New Playlist' : 'Створити новий плейлист',
        placeholder: isEn ? 'Playlist name...' : 'Назва плейлиста...',
        confirmText: isEn ? 'Create' : 'Створити',
        onConfirm: async (name) => {
            if (!name || !name.trim()) return;
            const newId = await plCreateCustomPlaylist(name.trim());
            if (newId) {
                if (typeof showToast === 'function') {
                    showToast(isEn ? `Playlist "${name.trim()}" created!` : `Плейлист "${name.trim()}" створено!`, 'ok');
                }
                plRenderProfileHTML();
                _plModalIsEditing = true; // Open directly in edit mode so user can add books!
                plOpenPlaylistModal(newId);
            }
        }
    });
}

function plShowRenameDialog(playlistId) {
    const isEn = plIsEn();
    const pl = plGetPlaylists().find(p => p.id === playlistId);
    if (!pl) return;
    const currentName = isEn ? (pl.name_en || pl.name) : (pl.name_uk || pl.name);

    plShowInputModal({
        title: isEn ? 'Rename Playlist' : 'Перейменувати плейлист',
        placeholder: isEn ? 'New name...' : 'Нова назва...',
        defaultValue: currentName,
        confirmText: isEn ? 'Save' : 'Зберегти',
        onConfirm: async (name) => {
            if (!name || !name.trim()) return;
            await plRenamePlaylist(playlistId, name.trim());
            if (typeof showToast === 'function') {
                showToast(isEn ? 'Playlist renamed!' : 'Плейлист перейменовано!', 'ok');
            }
        }
    });
}

function plShowDeleteConfirm(playlistId) {
    const isEn = plIsEn();
    const pl = plGetPlaylists().find(p => p.id === playlistId);
    if (!pl || pl.isDefault) return; // Prevent deleting defaults
    const displayName = isEn ? (pl.name_en || pl.name) : (pl.name_uk || pl.name);

    plShowInputModal({
        title: isEn ? 'Delete Playlist' : 'Видалити плейлист',
        message: isEn
            ? `Are you sure you want to delete "${displayName}"? All books in it will be removed.`
            : `Ви впевнені, що хочете видалити "${displayName}"? Всі книги у ньому будуть видалені.`,
        confirmText: isEn ? 'Delete' : 'Видалити',
        confirmDanger: true,
        noInput: true,
        onConfirm: async () => {
            await plDeletePlaylist(playlistId);
            if (typeof showToast === 'function') {
                showToast(isEn ? 'Playlist deleted' : 'Плейлист видалено', 'ok');
            }
        }
    });
}

function plShowInputModal({ title, placeholder, defaultValue, confirmText, message, confirmDanger, noInput, onConfirm }) {
    const existing = document.getElementById('pl-input-modal-overlay');
    if (existing) existing.remove();

    const isEn = plIsEn();
    const cancelText = isEn ? 'Cancel' : 'Скасувати';

    const overlay = document.createElement('div');
    overlay.id = 'pl-input-modal-overlay';
    overlay.className = 'pl-input-overlay';
    overlay.innerHTML = `
        <div class="pl-input-card">
            <h3 class="pl-input-title">${plEsc(title)}</h3>
            ${message ? `<p class="pl-input-message">${plEsc(message)}</p>` : ''}
            ${!noInput ? `<input type="text" class="pl-input-field" id="pl-input-field" placeholder="${plEsc(placeholder || '')}" value="${plEsc(defaultValue || '')}" maxlength="50">` : ''}
            <div class="pl-input-buttons">
                <button type="button" class="pl-input-cancel-btn" id="pl-input-cancel">${cancelText}</button>
                <button type="button" class="pl-input-confirm-btn ${confirmDanger ? 'pl-input-danger' : ''}" id="pl-input-confirm">${plEsc(confirmText)}</button>
            </div>
        </div>
    `;
    document.body.appendChild(overlay);

    const input = document.getElementById('pl-input-field');
    if (input) {
        setTimeout(() => { input.focus(); input.select(); }, 50);
    }

    const close = () => overlay.remove();
    overlay.onclick = (e) => { if (e.target === overlay) close(); };
    document.getElementById('pl-input-cancel').onclick = close;

    const doConfirm = async () => {
        const val = input ? input.value : '';
        close();
        if (onConfirm) await onConfirm(val);
    };

    document.getElementById('pl-input-confirm').onclick = doConfirm;
    if (input) {
        input.onkeydown = (e) => {
            if (e.key === 'Enter') doConfirm();
            if (e.key === 'Escape') close();
        };
    }
}

// =============================================
// BOOK DETAIL MODAL — "ADD TO PLAYLIST" BUTTON
// =============================================
function plGetModalButtonHTML(book) {
    const isEn = plIsEn();
    const btnLabel = isEn ? '📋 Add to Playlist' : '📋 Додати в плейлист';
    const playlists = plGetPlaylists();

    let optionsHtml = '';
    for (const pl of playlists) {
        const displayName = isEn ? (pl.name_en || pl.name) : (pl.name_uk || pl.name);
        optionsHtml += `<div class="pl-dropdown-option" data-pl-id="${plEsc(pl.id)}">${pl.icon || '📋'} ${plEsc(displayName)}</div>`;
    }

    const newPlaylistLabel = isEn ? '+ New Playlist...' : '+ Новий плейлист...';
    optionsHtml += `<div class="pl-dropdown-option pl-dropdown-new">${newPlaylistLabel}</div>`;

    return `
        <div class="pl-add-to-wrap" id="pl-add-to-wrap">
            <button type="button" class="bd-btn-playlist" id="bd-playlist-btn">${btnLabel}</button>
            <div class="pl-dropdown" id="pl-dropdown" style="display:none;">
                ${optionsHtml}
            </div>
        </div>
    `;
}

function plAttachModalListeners(book) {
    const wrap = document.getElementById('pl-add-to-wrap');
    if (!wrap) return;
    const btn = document.getElementById('bd-playlist-btn');
    const dropdown = document.getElementById('pl-dropdown');
    if (!btn || !dropdown) return;

    btn.onclick = (e) => {
        e.stopPropagation();
        const user = plGetUser();
        if (!user) {
            plPromptLogin();
            return;
        }

        const isEn = plIsEn();
        const playlists = plGetPlaylists();
        let optionsHtml = '';
        for (const pl of playlists) {
            const displayName = isEn ? (pl.name_en || pl.name) : (pl.name_uk || pl.name);
            const bookId = (book.id || book.title || '').trim().toLowerCase();
            const isIn = (pl.books || []).some(b => (b.id || b.title || '').trim().toLowerCase() === bookId);
            const checkMark = isIn ? ' ✓' : '';
            optionsHtml += `<div class="pl-dropdown-option ${isIn ? 'pl-already-in' : ''}" data-pl-id="${plEsc(pl.id)}">${pl.icon || '📋'} ${plEsc(displayName)}${checkMark}</div>`;
        }
        optionsHtml += `<div class="pl-dropdown-option pl-dropdown-new">${isEn ? '+ New Playlist...' : '+ Новий плейлист...'}</div>`;
        dropdown.innerHTML = optionsHtml;

        dropdown.style.display = dropdown.style.display === 'none' ? 'block' : 'none';
        plAttachDropdownOptionListeners(book, dropdown);
    };

    document.addEventListener('click', function _closePlDropdown(e) {
        if (!wrap.contains(e.target)) {
            dropdown.style.display = 'none';
        }
    });
}

function plAttachDropdownOptionListeners(book, dropdown) {
    dropdown.querySelectorAll('.pl-dropdown-option:not(.pl-dropdown-new)').forEach(opt => {
        opt.onclick = async (e) => {
            e.stopPropagation();
            dropdown.style.display = 'none';
            const plId = opt.dataset.plId;
            const isEn = plIsEn();
            const pl = plGetPlaylists().find(p => p.id === plId);
            const plName = pl ? (isEn ? (pl.name_en || pl.name) : (pl.name_uk || pl.name)) : '';

            const added = await plAddBookToPlaylist(plId, book);
            if (added) {
                if (typeof showToast === 'function') {
                    showToast(isEn ? `Added to "${plName}"!` : `Додано до "${plName}"!`, 'ok');
                }
            } else {
                if (typeof showToast === 'function') {
                    showToast(isEn ? `Already in "${plName}"` : `Вже у списку "${plName}"`, 'warn');
                }
            }
        };
    });

    const newOpt = dropdown.querySelector('.pl-dropdown-new');
    if (newOpt) {
        newOpt.onclick = (e) => {
            e.stopPropagation();
            dropdown.style.display = 'none';
            const isEn = plIsEn();
            plShowInputModal({
                title: isEn ? 'Create & Add Book' : 'Створити та додати книгу',
                placeholder: isEn ? 'Playlist name...' : 'Назва плейлиста...',
                confirmText: isEn ? 'Create' : 'Створити',
                onConfirm: async (name) => {
                    if (!name || !name.trim()) return;
                    const newId = await plCreateCustomPlaylist(name.trim());
                    if (newId) {
                        await plAddBookToPlaylist(newId, book);
                        if (typeof showToast === 'function') {
                            showToast(isEn ? `Created "${name.trim()}" and added book!` : `Створено "${name.trim()}" і додано книгу!`, 'ok');
                        }
                    }
                }
            });
        };
    }
}

// Global exports
window.plRenderProfileSection = plRenderProfileSection;
window.plGetModalButtonHTML = plGetModalButtonHTML;
window.plAttachModalListeners = plAttachModalListeners;
window.plInitForUser = plInitForUser;
window.plOpenPlaylistModal = plOpenPlaylistModal;
window.plClosePlaylistModal = plClosePlaylistModal;
window.plSyncFromFirestore = plSyncFromFirestore;

// Automatic auth state change listener across all pages
if (typeof firebase !== 'undefined') {
    try {
        firebase.auth().onAuthStateChanged((user) => {
            const expectedUid = user ? user.uid : 'guest';
            if (_plCurrentUid !== expectedUid || (user && user.uid && !_plCloudSyncedUids.has(user.uid))) {
                plInitForUser(user);
                if (document.getElementById('playlists-section')) {
                    plRenderProfileHTML();
                }
            }
        });
    } catch (_) {}
}

