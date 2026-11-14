// --- GESTIÓN DE DATOS ---
let db = {}; // Ahora empieza vacío y se llena al cargar

// En GitHub Pages (o abriendo el archivo directo) no existe el servidor Python: se usa el modo demostración
const HAS_SERVER = location.protocol !== 'file:' && !location.hostname.endsWith('github.io');

// Función para cargar datos del servidor Python.
// Si no hay servidor (por ejemplo en GitHub Pages) funciona en modo demostración:
// lee database.json y guarda los cambios en el navegador (localStorage).
async function loadData() {
	try {
		if (!HAS_SERVER) throw new Error('Sin servidor');
		const response = await fetch('/api/db');
		if (!response.ok) throw new Error('Sin servidor');
		db = await response.json();
		console.log("Datos cargados:", db);
	} catch (error) {
		try {
			const saved = localStorage.getItem('db_demo');
			if (saved) {
				db = JSON.parse(saved);
			} else {
				const response = await fetch('database.json');
				db = await response.json();
			}
			console.log("Modo demostración: datos cargados", db);
		} catch (demoError) {
			console.error("Error cargando datos:", demoError);
		}
	}
}

// Función para guardar cambios en el servidor Python (o en el navegador en modo demostración)
async function saveData() {
	try {
		if (!HAS_SERVER) throw new Error('Sin servidor');
		const response = await fetch('/api/db', {
			method: 'POST',
			headers: { 'Content-Type': 'application/json' },
			body: JSON.stringify(db)
		});
		if (!response.ok) throw new Error('Sin servidor');
		console.log("Cambios guardados en JSON");
	} catch (error) {
		try {
			localStorage.setItem('db_demo', JSON.stringify(db));
			console.log("Modo demostración: cambios guardados en el navegador");
		} catch (storageError) {
			console.error("Error guardando:", storageError);
		}
	}
}

		// --- GESTIÓN DE ESTADO ---
let currentUser = null;
let captureContext = {};

		// --- ELEMENTOS DEL DOM ---
const allViews = document.querySelectorAll('.view');
const welcomePanel = document.querySelector('.welcome-panel');
const allPanelContents = document.querySelectorAll('.panel-content');
const loginForm = document.getElementById('login-form');
const roleButtons = document.querySelectorAll('[data-role]');
const backToRoleBtn = document.getElementById('back-to-role-btn');
const logoutBtn = document.getElementById('logout-btn');
const dashboardButtonsContainer = document.getElementById('dashboard-buttons');
const captureForm = document.getElementById('capture-form');
const confirmationContainer = document.getElementById('confirmation-container');

		// --- NAVEGACIÓN ---
function showView(viewId) {
	allViews.forEach(v => v.classList.add('hidden'));
	const viewToShow = document.getElementById(viewId);
	if(viewToShow) viewToShow.classList.remove('hidden');
	
	const isAuthView = ['role-selection-view', 'login-view'].includes(viewId);
	document.querySelector('.unified-container').classList.toggle('layout-flipped', !isAuthView);

			// --- Lógica del Panel Azul Dinámico ---
	allPanelContents.forEach(p => p.classList.add('hidden'));
	let panelToShow = 'panel-auth'; // Default
	if (['dashboard-view'].includes(viewId)) {
		panelToShow = 'panel-dashboard';
	} else if (['event-list-view', 'classroom-list-view', 'capture-view', 'student-search-view'].includes(viewId)) {
		panelToShow = 'panel-registration';
	} else if (['manage-events-view', 'event-form-view', 'manage-users-view', 'user-form-view', 'manage-classrooms-view', 'classroom-form-view', 'attendance-log-view'].includes(viewId)) {
		panelToShow = 'panel-admin';
	}
	const panel = document.getElementById(panelToShow);
	if(panel) panel.classList.remove('hidden');
}

// --- RENDERIZADO DINÁMICO ---
function renderDashboard() {
	if (!currentUser) return;
	document.getElementById('user-name-display').textContent = currentUser.name;
	let buttonsHTML = '';
	
	if (currentUser.role === 'student') {
		buttonsHTML += `<button class="btn" data-action="search-staff">Buscar Personal</button>`;
	}
	buttonsHTML += `<button class="btn" data-action="register-event">Registrarse en Evento</button>`;
	buttonsHTML += `<button class="btn" data-action="register-classroom">Registrar Ingreso a Salón</button>`;
	if (currentUser.role === 'admin' || currentUser.role === 'coordinator') {
		buttonsHTML += `<button class="btn btn-tertiary" data-action="manage-events">Gestionar Eventos</button>`;
		buttonsHTML += `<button class="btn btn-tertiary" data-action="view-attendance">Ver Asistencias a Salones</button>`;
	}
	if (currentUser.role === 'admin') {
		buttonsHTML += `<button class="btn btn-tertiary" data-action="manage-users">Gestionar Usuarios</button>`;
		buttonsHTML += `<button class="btn btn-tertiary" data-action="manage-classrooms">Gestionar Salones</button>`;
	}
	dashboardButtonsContainer.innerHTML = buttonsHTML;
	showView('dashboard-view');
}

function renderEventList(containerId, forManagement) {
	const container = document.getElementById(containerId);
	container.innerHTML = '';
	const events = Object.values(db.events);
	if (events.length === 0) {
		container.innerHTML = '<p style="padding: 1rem; color: var(--texto-secundario);">No hay eventos disponibles.</p>';
		return;
	}
	events.forEach(event => {
		const actionsHTML = forManagement
		? `<button class="btn btn-tertiary" data-action="edit" data-id="${event.id}">Editar</button>
		<button class="btn btn-danger" data-action="delete" data-id="${event.id}">Eliminar</button>`
		: `<button class="btn btn-secondary" data-action="register" data-id="${event.id}">Registrarse</button>`;
		
		container.innerHTML += `
			<div class="list-item">
				<div class="list-item-info">
					<p>${event.name}</p>
					<small>${event.date} - ${event.place}</small>
				</div>
				<div class="list-item-actions">${actionsHTML}</div>
		</div>`;
	});
}

function renderUserList() {
	const container = document.getElementById('manage-user-list-container');
	container.innerHTML = '';
	Object.values(db.users).forEach(user => {
		const statusClass = user.status === 'active' ? 'active' : 'inactive';
		const toggleAction = user.status === 'active' ? 'deactivate' : 'activate';
		const toggleText = user.status === 'active' ? 'Desactivar' : 'Activar';
		const isCurrentUser = user.id === currentUser.id;

		container.innerHTML += `
			<div class="list-item">
				<div class="list-item-info">
					<p>${user.name} <span class="user-status ${statusClass}">${user.status === 'active' ? 'Activo' : 'Inactivo'}</span></p>
					<small>${user.role}</small>
				</div>
				<div class="list-item-actions">
				   <button class="btn btn-tertiary" data-action="edit-user" data-id="${user.id}">Editar</button>
				   <button class="btn ${toggleAction === 'deactivate' ? 'btn-danger' : 'btn-secondary'}" data-action="${toggleAction}" data-id="${user.id}" ${isCurrentUser ? 'disabled' : ''}>${toggleText}</button>
				</div>
		</div>`;
	});
}

function renderAttendanceLog() {
	const container = document.getElementById('attendance-log-container');
	container.innerHTML = '';
	if (db.attendance.length === 0) {
		container.innerHTML = '<p style="padding: 1rem; color: var(--texto-secundario);">No hay registros de asistencia.</p>';
		return;
	}
	db.attendance.slice().reverse().forEach(record => {
		const user = db.users[record.userId];
		const classroom = db.classrooms[record.classroomId];
		const timestamp = new Date(record.timestamp).toLocaleString('es-CO', { dateStyle: 'short', timeStyle: 'short' });
		container.innerHTML += `
			<div class="list-item">
				<div class="list-item-info">
					<p>${user ? user.name : 'Usuario Desconocido'}</p>
					<small>Ingresó a: <strong>${classroom ? classroom.name : 'Salón Desconocido'}</strong> el ${timestamp}</small>
				</div>
		</div>`;
	});
}

function renderClassroomList(containerId, forManagement) {
	const container = document.getElementById(containerId);
	container.innerHTML = '';
	if (Object.keys(db.classrooms).length === 0) {
		container.innerHTML = '<p style="padding: 1rem; color: var(--texto-secundario);">No hay salones creados.</p>';
		return;
	}
	Object.values(db.classrooms).forEach(classroom => {
		const actionsHTML = forManagement
		? `<button class="btn btn-tertiary" data-action="edit-classroom" data-id="${classroom.id}">Editar</button>
		<button class="btn btn-danger" data-action="delete-classroom" data-id="${classroom.id}">Eliminar</button>`
		: `<button class="btn btn-secondary" data-action="register-classroom" data-id="${classroom.id}">Ingresar</button>`;
		
		container.innerHTML += `
			<div class="list-item">
				<div class="list-item-info">
					<p>${classroom.name}</p>
				</div>
				<div class="list-item-actions">${actionsHTML}</div>
		</div>`;
	});
}

// --- LÓGICA DE EVENTOS ---
roleButtons.forEach(btn => btn.addEventListener('click', () => {
	document.getElementById('login-title').textContent = `Acceso ${btn.textContent.split(' ')[1]}`;
	loginForm.dataset.role = btn.dataset.role;
	showView('login-view');
}));

loginForm.addEventListener('submit', (e) => {
	e.preventDefault();
	const email = document.getElementById('email').value.toLowerCase();
	const password = document.getElementById('password').value;
	const role = loginForm.dataset.role;
	const errorEl = document.getElementById('login-error');
	errorEl.classList.add('hidden');

	const expectedDomain = { admin: '@uniminuto.edu', coordinator: '@uniminuto.edu', student: '@uniminuto.edu.co'}[role];
	
	if (!email.endsWith(expectedDomain)) {
		errorEl.textContent = `Error: El correo para este rol debe terminar en ${expectedDomain}`;
		errorEl.classList.remove('hidden');
		return;
	}

	const userFound = Object.values(db.users).find(u => u.email === email && u.password === password && u.role === role);
	
	if (userFound) {
		if (userFound.status === 'active') {
			currentUser = userFound;
			renderDashboard();
		} else {
			errorEl.textContent = 'Esta cuenta ha sido desactivada.';
			errorEl.classList.remove('hidden');
		}
	} else {
		errorEl.textContent = 'Credenciales incorrectas.';
		errorEl.classList.remove('hidden');
	}
});

dashboardButtonsContainer.addEventListener('click', (e) => {
	if (e.target.tagName !== 'BUTTON') return;
	const action = e.target.dataset.action;
	const confirmationContainer = document.getElementById('confirmation-container');

	if (action === 'register-event') {
		renderEventList('event-list-container', false);
		showView('event-list-view');
	} else if (action === 'register-classroom') {
		renderClassroomList('classroom-list-container', false);
		showView('classroom-list-view');
	} else if (action === 'manage-events') {
		renderEventList('manage-event-list-container', true);
		showView('manage-events-view');
	} else if (action === 'manage-users') {
		renderUserList();
		showView('manage-users-view');
	} else if (action === 'search-staff') {
		showView('student-search-view');
		document.getElementById('staff-info-container').classList.add('hidden');
		document.getElementById('staff-events-container').classList.add('hidden');
	} else if (action === 'view-attendance') {
		renderAttendanceLog();
		showView('attendance-log-view');
	} else if (action === 'manage-classrooms') {
		renderClassroomList('manage-classroom-list-container', true);
		showView('manage-classrooms-view');
	}
	if(confirmationContainer) confirmationContainer.innerHTML = '';
});

document.getElementById('event-list-container').addEventListener('click', e => {
	if (e.target.dataset.action === 'register') {
		const eventId = e.target.dataset.id;
		captureContext = { type: 'event', id: eventId };
		const event = db.events[eventId];
		const creator = db.users[event.creatorId];

		let qrHtml = '';
		if (event.link) {
			// Usamos una API segura para generar la imagen
			const qrApiUrl = `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent(event.link)}`;
			qrHtml = `
				<div style="text-align: center; margin-top: 1rem; padding-top: 1rem; border-top: 1px solid #eee;">
					<p style="margin-bottom: 0.5rem; font-size: 0.9rem;"><strong>Escanea el formulario:</strong></p>
					<img src="${qrApiUrl}" alt="QR del Evento" style="border: 2px solid white; border-radius: 8px; box-shadow: 0 2px 5px rgba(0,0,0,0.1);">
					<p><a href="${event.link}" target="_blank" style="color: var(--color-primario); text-decoration: underline;">O haz clic aquí para entrar</a></p>
				</div>
			`;
		}
		
		document.getElementById('capture-details').innerHTML = `
			<div class="confirmation-card">
				<h4>Detalles del Evento</h4>
				<p><strong>Evento:</strong> ${event.name}</p>
				<p><strong>Fecha y Hora:</strong> ${event.date} a las ${event.time}</p>
				<p><strong>Lugar:</strong> ${event.place}</p>
				<p><strong>Organizado por:</strong> ${creator.name}</p>
				
				${qrHtml}
			</div>`;
		showView('capture-view');
	}
});

document.getElementById('classroom-list-container').addEventListener('click', e => {
	if (e.target.dataset.action === 'register-classroom') {
		const classroomId = e.target.dataset.id;
		captureContext = { type: 'classroom', id: classroomId };
		const classroom = db.classrooms[classroomId];
		document.getElementById('capture-details').innerHTML = `
			<div class="confirmation-card">
				<h4>Registro de Ingreso</h4>
				<p><strong>Salón:</strong> ${classroom.name}</p>
		</div>`;
		showView('capture-view');
	}
});

document.getElementById('manage-events-view').addEventListener('click', e => {
	if (e.target.id === 'go-to-create-event-btn') {
		document.getElementById('event-form-title').textContent = "Crear Nuevo Evento";
		document.getElementById('event-form').reset();
		document.getElementById('event-id').value = '';
		showView('event-form-view');
	}
	const action = e.target.dataset.action;
	const eventId = e.target.dataset.id;
	if (action === 'edit') {
		const event = db.events[eventId];
		document.getElementById('event-form-title').textContent = "Editar Evento";
		document.getElementById('event-id').value = event.id;
		document.getElementById('event-name').value = event.name;
		document.getElementById('event-date').value = event.date;
		document.getElementById('event-time').value = event.time;
		document.getElementById('event-place').value = event.place;
		document.getElementById('event-link').value = event.link;
		document.getElementById('event-desc').value = event.description;
		document.getElementById('event-obj').value = event.objective;
		showView('event-form-view');
	} else if (action === 'delete') {
		if (confirm(`¿Estás seguro de que quieres eliminar el evento "${db.events[eventId].name}"?`)) {
			delete db.events[eventId];
			saveData();
			renderEventList('manage-event-list-container', true);
		}
	}
});

document.getElementById('event-form').addEventListener('submit', e => {
	e.preventDefault();
	const eventId = document.getElementById('event-id').value;
	const eventData = {
		name: document.getElementById('event-name').value,
		date: document.getElementById('event-date').value,
		time: document.getElementById('event-time').value,
		place: document.getElementById('event-place').value,
		link: document.getElementById('event-link').value,
		description: document.getElementById('event-desc').value,
		objective: document.getElementById('event-obj').value,
		creatorId: currentUser.id
	};

	if (eventId) {
		db.events[eventId] = { ...db.events[eventId], ...eventData };
	} else {
		const newId = "EVT" + String(Date.now()).slice(-4);
		eventData.id = newId;
		db.events[newId] = eventData;
	}
	saveData();
	alert('Evento guardado exitosamente.');
	renderEventList('manage-event-list-container', true);
	showView('manage-events-view');
});

captureForm.addEventListener('submit', (e) => {
	e.preventDefault();
	const userId = document.getElementById('capture-id').value;
	const user = db.users[userId];
	confirmationContainer.innerHTML = '';
	if (!user) {
		confirmationContainer.innerHTML = `<p style="color:var(--color-error); margin-top:1rem;">Usuario con ID ${userId} no encontrado.</p>`;
		return;
	}

	if (captureContext.type === 'classroom') {
		db.attendance.push({
			userId: user.id,
			classroomId: captureContext.id,
			timestamp: new Date().toISOString()
		});
		saveData();
	}

	confirmationContainer.innerHTML = `
		<div class="confirmation-card">
			<h4>Usuario Registrado</h4>
			<div class="user-card">
				<img src="https://placehold.co/100x100/01036B/FFFFFF?text=${user.name.charAt(0)}" alt="Foto">
				<div class="user-details">
					<h3>${user.name}</h3>
					<p>${captureContext.type === 'classroom' ? user.program : user.role}</p>
				</div>
			</div>
	</div>`;
	captureForm.reset();
});

document.getElementById('manage-users-view').addEventListener('click', e => {
	const action = e.target.dataset.action;
	const userId = e.target.dataset.id;
	if (e.target.id === 'go-to-create-user-btn') {
		document.getElementById('user-form-title').textContent = "Crear Nuevo Usuario";
		document.getElementById('user-form').reset();
		document.getElementById('user-id').value = '';
		document.getElementById('user-password').setAttribute('required', 'true');
		showView('user-form-view');
		return;
	}

	if (!action) return;

	if (action === 'edit-user') {
		const user = db.users[userId];
		document.getElementById('user-form-title').textContent = "Editar Usuario";
		document.getElementById('user-id').value = user.id;
		document.getElementById('user-name').value = user.name;
		document.getElementById('user-email').value = user.email;
		document.getElementById('user-password').value = ''; 
		document.getElementById('user-password').removeAttribute('required');
		document.getElementById('user-role').value = user.role;
		document.getElementById('user-program').value = user.program;
		showView('user-form-view');
	} else if (action === 'deactivate') {
		db.users[userId].status = 'inactive';
		saveData();
		renderUserList();
	} else if (action === 'activate') {
		db.users[userId].status = 'active';
		saveData();
		renderUserList();
	}
});

const studentSearchForm = document.getElementById('student-search-form');
const staffInfoContainer = document.getElementById('staff-info-container');
const staffEventsContainer = document.getElementById('staff-events-container');
const staffEventsList = document.getElementById('staff-events-list');

studentSearchForm.addEventListener('submit', e => {
	e.preventDefault();
	staffInfoContainer.innerHTML = '';
	staffEventsList.innerHTML = '';
	staffInfoContainer.classList.add('hidden');
	staffEventsContainer.classList.add('hidden');

	const searchId = document.getElementById('student-search-id').value;
	const user = db.users[searchId];

	if (!user || (user.role !== 'admin' && user.role !== 'coordinator')) {
		alert('ID no encontrado o no corresponde a personal administrativo.');
		return;
	}

	staffInfoContainer.innerHTML = `
		<div class="confirmation-card">
			<div class="user-card">
				<img src="https://placehold.co/100x100/01036B/FFFFFF?text=${user.name.charAt(0)}" alt="Foto">
				<div class="user-details">
					<h3>${user.name}</h3>
					<p>${user.position}</p>
					<p>${user.email}</p>
					<a href="https://teams.microsoft.com/l/chat/0/0?users=${user.email}" class="btn-teams" target="_blank" rel="noopener noreferrer">Contactar en Teams</a>
				</div>
			</div>
	</div>`;
	staffInfoContainer.classList.remove('hidden');

	const createdEvents = Object.values(db.events).filter(event => event.creatorId === user.id);

	if (createdEvents.length > 0) {
		createdEvents.forEach(event => {
			staffEventsList.innerHTML += `
				<div class="list-item">
					<div class="list-item-info">
						<p>${event.name}</p>
						<small>${event.date} - ${event.place}</small>
					</div>
					<div class="list-item-actions">
						<button class="btn btn-secondary" data-action="register" data-id="${event.id}">Registrarse</button>
					</div>
			</div>`;
		});
		staffEventsContainer.classList.remove('hidden');
	} else {
		staffEventsList.innerHTML = '<p style="padding: 1rem; color: var(--texto-secundario);">Esta persona no ha creado eventos.</p>';
		staffEventsContainer.classList.remove('hidden');
	}
});

staffEventsList.addEventListener('click', e => {
	if (e.target.dataset.action === 'register') {
		const eventId = e.target.dataset.id;
		captureContext = { type: 'event', id: eventId };
		const event = db.events[eventId];
		const creator = db.users[event.creatorId];
		
		document.getElementById('capture-details').innerHTML = `
			<div class="confirmation-card">
				<h4>Detalles del Evento</h4>
				<p><strong>Evento:</strong> ${event.name}</p>
				<p><strong>Fecha y Hora:</strong> ${event.date} a las ${event.time}</p>
				<p><strong>Lugar:</strong> ${event.place}</p>
				<p><strong>Organizado por:</strong> ${creator.name}</p>
		</div>`;
		showView('capture-view');
	}
});


document.getElementById('user-form').addEventListener('submit', e => {
	e.preventDefault();
	const userId = document.getElementById('user-id').value;
	const password = document.getElementById('user-password').value;
	const userData = {
		name: document.getElementById('user-name').value,
		email: document.getElementById('user-email').value,
		role: document.getElementById('user-role').value,
		program: document.getElementById('user-program').value,
		status: 'active'
	};

	if (userId) { // Editando
		db.users[userId] = { ...db.users[userId], ...userData };
		if (password) db.users[userId].password = password;
	} else { // Creando
		const newId = String(Date.now()).slice(-4);
		userData.id = newId;
		userData.password = password;
		db.users[newId] = userData;
	}
	saveData();
	alert('Usuario guardado exitosamente.');
	renderUserList();
	showView('manage-users-view');
});

document.getElementById('manage-classrooms-view').addEventListener('click', e => {
	if (e.target.id === 'go-to-create-classroom-btn') {
		document.getElementById('classroom-form-title').textContent = "Crear Nuevo Salón";
		document.getElementById('classroom-form').reset();
		document.getElementById('classroom-id').value = '';
		showView('classroom-form-view');
	}
	const action = e.target.dataset.action;
	const classroomId = e.target.dataset.id;
	if(action === 'edit-classroom') {
		const classroom = db.classrooms[classroomId];
		document.getElementById('classroom-form-title').textContent = "Editar Salón";
		document.getElementById('classroom-id').value = classroom.id;
		document.getElementById('classroom-name').value = classroom.name;
		showView('classroom-form-view');
	}
	if(action === 'delete-classroom') {
		if (confirm(`¿Seguro que quieres eliminar el salón "${db.classrooms[classroomId].name}"?`)) {
			delete db.classrooms[classroomId];
			saveData();
			renderClassroomList('manage-classroom-list-container', true);
		}
	}
});

document.getElementById('classroom-form').addEventListener('submit', e => {
	e.preventDefault();
	const classroomId = document.getElementById('classroom-id').value;
	const classroomName = document.getElementById('classroom-name').value;
	
	if (classroomId) { // Editando
		db.classrooms[classroomId].name = classroomName;
	} else { // Creando
		const newId = "SALON" + String(Date.now()).slice(-4);
		db.classrooms[newId] = { id: newId, name: classroomName };
	}
	saveData();
	alert('Salón guardado.');
	renderClassroomList('manage-classroom-list-container', true);
	showView('manage-classrooms-view');
});

// --- Botones de regreso ---
backToRoleBtn.addEventListener('click', () => showView('role-selection-view'));
document.querySelectorAll('.back-to-dashboard').forEach(btn => btn.addEventListener('click', () => showView('dashboard-view')));
document.querySelector('.back-to-manage-events').addEventListener('click', () => showView('manage-events-view'));
document.querySelector('.back-to-manage-users').addEventListener('click', () => showView('manage-users-view'));
document.querySelector('.back-to-manage-classrooms').addEventListener('click', () => showView('manage-classrooms-view'));
logoutBtn.addEventListener('click', () => {
	currentUser = null;
	showView('role-selection-view');
});

// --- Inicialización ---
loadData().then(() => {
	showView('role-selection-view');
});
