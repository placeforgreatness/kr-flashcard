// Đăng nhập Google và đồng bộ tiến độ qua Firestore. Dữ liệu nằm ở users/<uid>/data/<doc>.
const config = window.FIREBASE_CONFIG;
if (config) {
  const [{ initializeApp }, auth, fs] = await Promise.all([
    import('./vendor/firebase-app.js'), import('./vendor/firebase-auth.js'), import('./vendor/firebase-firestore.js')]);
  const app = initializeApp(config), session = auth.getAuth(app), db = fs.getFirestore(app);
  const box = document.getElementById('acct'), who = document.getElementById('who'), button = document.getElementById('login');
  let stop = null;

  const store = uid => {
    const col = fs.collection(db, 'users', uid, 'data');
    return {
      // merge: hai máy cùng ghi thì chỉ đổi đúng thẻ của mình. Chủ đề tự thêm thì thay cả tài liệu.
      doc: id => ({
        set: v => fs.setDoc(fs.doc(col, id), v, { merge: id === 'flashcards' || id === 'notes' }),
        update: v => fs.setDoc(fs.doc(col, id), v, { merge: true }),
      }),
      onSnapshot: (next, error) => fs.onSnapshot(col, { includeMetadataChanges: true }, next, error),
    };
  };

  auth.onAuthStateChanged(session, user => {
    stop?.(); stop = null;
    box.hidden = false;
    who.textContent = user ? user.email : '';
    button.textContent = user ? 'Đăng xuất' : 'Đăng nhập Google để đồng bộ';
    if (user) stop = window.flash.connect(user.uid, store(user.uid));
  });

  const problems = {
    'auth/popup-blocked': 'Trình duyệt đã chặn cửa sổ đăng nhập. Cho phép cửa sổ bật lên rồi bấm lại.',
    'auth/unauthorized-domain': 'Tên miền này chưa được thêm vào Authorized domains trong Firebase.',
    'auth/operation-not-allowed': 'Đăng nhập Google chưa được bật trong Firebase (Authentication > Sign-in method).',
    'auth/network-request-failed': 'Không có kết nối mạng. Kiểm tra mạng rồi bấm lại.',
  };
  button.onclick = async () => {
    if (session.currentUser) return auth.signOut(session);
    try { await auth.signInWithPopup(session, new auth.GoogleAuthProvider()); }
    catch (e) {
      if (/popup-closed|cancelled-popup/.test(e.code)) return;
      who.textContent = problems[e.code] || 'Chưa đăng nhập được. Mở trang bằng Chrome hoặc Safari rồi bấm lại.';
    }
  };
}
