const ADMIN_PASSWORD = 'admin123';
let currentRole  = null;
let selectedRole = null;

const Auth = {
  selectRole(role) {
    selectedRole = role;
    document.querySelectorAll('.access-card').forEach(c => c.classList.remove('selected','visitor','admin'));
    document.getElementById(role === 'visitor' ? 'cardVisitor' : 'cardAdmin').classList.add('selected', role);
    const adminForm = document.getElementById('adminForm');
    if (role === 'admin') {
      adminForm.classList.add('visible');
      document.getElementById('adminPassword').focus();
    } else {
      adminForm.classList.remove('visible');
      document.getElementById('loginError').textContent = '';
    }
    document.getElementById('btnEnter').disabled = false;
  },

  submitLogin() {
    const errorEl = document.getElementById('loginError');
    errorEl.textContent = '';
    if (!selectedRole) { errorEl.textContent = 'Selecciona un tipo de acceso.'; return; }
    if (selectedRole === 'visitor') { this._startSession('visitor'); return; }
    const pw = document.getElementById('adminPassword').value.trim();
    if (!pw) { errorEl.textContent = 'Ingresa la contraseña.'; return; }
    if (pw !== ADMIN_PASSWORD) {
      errorEl.textContent = '✕ Contraseña incorrecta.';
      document.getElementById('adminPassword').value = '';
      const wrap = document.getElementById('adminPassword').parentElement;
      wrap.style.borderColor = 'var(--red)';
      setTimeout(() => wrap.style.borderColor = '', 1500);
      return;
    }
    this._startSession('admin');
  },

  _startSession(role) {
    currentRole = role;
    document.getElementById('loginScreen').classList.remove('active');
    document.getElementById('appScreen').classList.add('active');
    window.dispatchEvent(new CustomEvent('auth:login', { detail: { role } }));
  },

  logout() {
    currentRole = selectedRole = null;
    document.querySelectorAll('.access-card').forEach(c => c.classList.remove('selected','visitor','admin'));
    document.getElementById('adminForm').classList.remove('visible');
    document.getElementById('adminPassword').value = '';
    document.getElementById('loginError').textContent = '';
    document.getElementById('btnEnter').disabled = true;
    document.getElementById('appScreen').classList.remove('active');
    document.getElementById('loginScreen').classList.add('active');
    window.dispatchEvent(new CustomEvent('auth:logout'));
  },

  togglePassword() {
    const input = document.getElementById('adminPassword');
    input.type = input.type === 'password' ? 'text' : 'password';
  },

  getRole()    { return currentRole; },
  isAdmin()    { return currentRole === 'admin'; },
  isLoggedIn() { return currentRole !== null; },
};

window.Auth = Auth;