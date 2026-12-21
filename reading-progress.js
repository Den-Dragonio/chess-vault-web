/* ====================================================
   CHESS VAULT — READING PROGRESS MODULE
   - Tracks online reading progress (current page, total pages, percentage, timestamp)
   - Synchronous local cache via localStorage
   - Asynchronous 2-way sync with Firebase Firestore:
     user_reading/{uid}/books/{bookId}
   - Filters currently reading list by condition: (currentPage >= 10)
   ==================================================== */

(function () {
    const STORAGE_KEY_PREFIX = 'chess_vault_reading_progress_';

    function getStorageKey(uid) {
        return STORAGE_KEY_PREFIX + (uid || 'guest');
    }

    function getDb() {
        return window.db || (typeof firebase !== 'undefined' && firebase.apps?.length ? firebase.firestore() : null);
    }

    function getUser() {
        try {
            if (typeof firebase !== 'undefined' && firebase.apps?.length) {
                const u = firebase.auth().currentUser;
                if (u) return u;
            }
        } catch (_) {}
        if (window.auth && window.auth.currentUser) return window.auth.currentUser;
        return null;
    }

    function safeId(id) {
        if (!id) return 'unknown_' + Date.now();
        return String(id).trim().replace(/[\/\#\$\.\[\]]/g, '_');
    }

    function loadLocal(uid) {
        try {
            const raw = localStorage.getItem(getStorageKey(uid));
            if (raw) {
                const parsed = JSON.parse(raw);
                if (Array.isArray(parsed)) return parsed;
            }
        } catch (_) {}
        return [];
    }

    function saveLocal(uid, list) {
        try {
            localStorage.setItem(getStorageKey(uid), JSON.stringify(list));
        } catch (_) {}
    }

    const ReadingProgress = {
        /**
         * Save reading progress for a book
         * @param {string|null} uid 
         * @param {Object} data - { id, title, author, coverUrl, url, format, currentPage, totalPages, notesCount, bookmarksCount }
         */
        async saveProgress(uid, data) {
            if (!data || !data.id) return null;
            const currentUid = uid || (getUser() ? getUser().uid : 'guest');
            const list = loadLocal(currentUid);

            const bookId = String(data.id).trim();
            const total = parseInt(data.totalPages) || 1;
            const current = Math.min(Math.max(1, parseInt(data.currentPage) || 1), total);
            const percentage = Math.round((current / total) * 100);
            const now = Date.now();

            const idx = list.findIndex(b => String(b.id).trim() === bookId);
            const existing = idx >= 0 ? list[idx] : null;
            const reachedThreshold = current >= 10 || (total >= 10 && percentage >= 10);
            const stickyCurrentlyReading = Boolean((existing && existing.inCurrentlyReading) || data.inCurrentlyReading || reachedThreshold);

            const record = {
                id: bookId,
                title: data.title || bookId,
                author: data.author || '—',
                coverUrl: data.coverUrl || '',
                url: data.url || '',
                format: (data.format || 'pdf').toLowerCase(),
                currentPage: current,
                totalPages: total,
                percentage: percentage,
                inCurrentlyReading: stickyCurrentlyReading,
                updatedAt: now,
                notesCount: data.notesCount || 0,
                bookmarksCount: data.bookmarksCount || 0
            };

            if (idx >= 0) {
                list[idx] = { ...list[idx], ...record, inCurrentlyReading: stickyCurrentlyReading };
            } else {
                list.unshift(record);
            }

            saveLocal(currentUid, list);
            window.dispatchEvent(new CustomEvent('chessVaultReadingProgressUpdated', { detail: record }));

            // Firestore sync in background if authenticated
            if (currentUid && currentUid !== 'guest') {
                const firestore = getDb();
                if (firestore) {
                    try {
                        const docRef = firestore
                            .collection('user_reading').doc(currentUid)
                            .collection('books').doc(safeId(bookId));

                        await docRef.set({
                            ...record,
                            serverUpdatedAt: firebase.firestore.FieldValue.serverTimestamp()
                        }, { merge: true });
                    } catch (err) {
                        console.warn('[ReadingProgress] Firestore sync error:', err.message || err);
                    }
                }
            }

            return record;
        },

        /**
         * Get reading progress for a specific book
         */
        getProgress(uid, bookId) {
            if (!bookId) return null;
            const currentUid = uid || (getUser() ? getUser().uid : 'guest');
            const list = loadLocal(currentUid);
            const cleanId = String(bookId).trim();
            return list.find(b => String(b.id).trim() === cleanId) || null;
        },

        /**
         * Get all books with progress
         */
        getAll(uid) {
            const currentUid = uid || (getUser() ? getUser().uid : 'guest');
            const list = loadLocal(currentUid);
            return list.slice().sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0));
        },

        /**
         * Filter books that count as "Currently Reading" (stays sticky once >= 10 pages or >= 10% reached, until manually removed)
         */
        getCurrentlyReading(uid) {
            const list = this.getAll(uid);
            return list.filter(b => {
                if (b.inCurrentlyReading === true) return true;
                const cur = parseInt(b.currentPage) || 0;
                const tot = parseInt(b.totalPages) || 1;
                const pct = parseInt(b.percentage) || 0;
                return cur >= 10 || (tot >= 10 && pct >= 10);
            });
        },

        /**
         * Sync progress from Firestore on login / profile load
         */
        async syncFromFirestore(uid) {
            if (!uid || uid === 'guest') return this.getAll(uid);
            const firestore = getDb();
            if (!firestore) return this.getAll(uid);

            try {
                const snap = await firestore
                    .collection('user_reading').doc(uid)
                    .collection('books')
                    .get();

                if (!snap.empty) {
                    const cloudList = [];
                    snap.forEach(doc => {
                        if (doc.id === '__playlists_v1__') return;
                        const d = doc.data();
                        if (d && d.isSystemPlaylistsMirror) return;
                        const curP = parseInt(d.currentPage) || 1;
                        const totP = parseInt(d.totalPages) || 1;
                        const pctP = parseInt(d.percentage) || 0;
                        cloudList.push({
                            id: d.id || doc.id,
                            title: d.title || '—',
                            author: d.author || '—',
                            coverUrl: d.coverUrl || '',
                            url: d.url || '',
                            format: d.format || 'pdf',
                            currentPage: curP,
                            totalPages: totP,
                            percentage: pctP,
                            inCurrentlyReading: Boolean(d.inCurrentlyReading || curP >= 10 || (totP >= 10 && pctP >= 10)),
                            updatedAt: d.updatedAt || Date.now(),
                            notesCount: d.notesCount || 0,
                            bookmarksCount: d.bookmarksCount || 0
                        });
                    });

                    // Merge with local storage (favor higher updatedAt, preserve sticky inCurrentlyReading)
                    const localList = loadLocal(uid);
                    const mergedMap = new Map();
                    localList.forEach(b => mergedMap.set(b.id, b));
                    cloudList.forEach(b => {
                        const existing = mergedMap.get(b.id);
                        const keepSticky = Boolean((existing && existing.inCurrentlyReading) || b.inCurrentlyReading);
                        if (!existing || (b.updatedAt || 0) >= (existing.updatedAt || 0)) {
                            mergedMap.set(b.id, { ...b, inCurrentlyReading: keepSticky });
                        } else if (keepSticky && !existing.inCurrentlyReading) {
                            mergedMap.set(b.id, { ...existing, inCurrentlyReading: true });
                        }
                    });

                    const finalList = Array.from(mergedMap.values()).sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0));
                    saveLocal(uid, finalList);
                    window.dispatchEvent(new CustomEvent('chessVaultReadingProgressUpdated'));
                    return finalList;
                } else {
                    // If cloud is empty yet local desktop has reading progress, sync local progress up
                    const localList = loadLocal(uid);
                    if (localList.length > 0) {
                        for (const item of localList.slice(0, 30)) {
                            try {
                                await firestore
                                    .collection('user_reading').doc(uid)
                                    .collection('books').doc(safeId(item.id))
                                    .set({
                                        ...item,
                                        serverUpdatedAt: firebase.firestore.FieldValue.serverTimestamp()
                                    }, { merge: true });
                            } catch (_) {}
                        }
                    }
                }
            } catch (err) {
                console.warn('[ReadingProgress] Sync from Firestore error:', err.message || err);
            }
            return this.getAll(uid);
        },

        /**
         * Remove a book from reading progress
         */
        async removeProgress(uid, bookId) {
            if (!bookId) return false;
            const currentUid = uid || (getUser() ? getUser().uid : 'guest');
            const list = loadLocal(currentUid);
            const cleanId = String(bookId).trim();
            const filtered = list.filter(b => String(b.id).trim() !== cleanId);
            saveLocal(currentUid, filtered);
            window.dispatchEvent(new CustomEvent('chessVaultReadingProgressUpdated', { detail: { id: cleanId, removed: true } }));

            if (currentUid && currentUid !== 'guest') {
                const firestore = getDb();
                if (firestore) {
                    try {
                        await firestore
                            .collection('user_reading').doc(currentUid)
                            .collection('books').doc(safeId(cleanId))
                            .delete();
                    } catch (err) {
                        console.warn('[ReadingProgress] Firestore delete error:', err.message || err);
                    }
                }
            }
            return true;
        }
    };

    window.ReadingProgress = ReadingProgress;
})();
