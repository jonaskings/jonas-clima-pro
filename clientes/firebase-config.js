/* Firebase config is intentionally public for a web app. Access is protected by
   Firebase Authentication and the Firestore rules configured in the project. */
(function () {
  const firebaseConfig = {
    apiKey: 'AIzaSyCvBvHcI3gR9CLao-0n7qL-nLHZ0fZ1LCI',
    authDomain: 'jonas-climapro.firebaseapp.com',
    projectId: 'jonas-climapro',
    storageBucket: 'jonas-climapro.firebasestorage.app',
    messagingSenderId: '418130585303',
    appId: '1:418130585303:web:9ae9bd38ba09091aaa7292',
    measurementId: 'G-FFRJ2EWEET'
  };
  if (!window.firebase) return;
  const app = firebase.apps.length ? firebase.app() : firebase.initializeApp(firebaseConfig);
  if (app.options.projectId !== firebaseConfig.projectId) {
    console.error('Proyecto Firebase incorrecto');
    return;
  }
  // Keep the customer session separate from the administrator session at '/'.
  const portal = firebase.apps.find(item => item.name === 'jonas-clientes') || firebase.initializeApp(firebaseConfig, 'jonas-clientes');
  const auth = portal.auth();
  const firstUser = instance => new Promise(resolve => {
    const unsubscribe = instance.onAuthStateChanged(user => { unsubscribe(); resolve(user); });
  });
  const ready = Promise.all([firstUser(auth), firstUser(app.auth())]).then(async ([current, legacy]) => {
    let migrated = false;
    try { migrated = localStorage.getItem('jonas-clima-clientes-migrated-auth') === 'yes'; } catch {}
    if (current || migrated || !legacy?.isAnonymous) return;
    try {
      await auth.updateCurrentUser(legacy);
      try { localStorage.setItem('jonas-clima-clientes-migrated-auth', 'yes'); } catch {}
    } catch (error) {
      console.error('No se pudo recuperar el acceso anterior del portal', error.code);
    }
  });
  window.jonasCloud = {auth, db:portal.firestore(), firebase, ready};
})();
