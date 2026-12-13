// Mock API de 4V GYM. Implementa la especificación openapi_4vGYM.yaml
// Se arranca con:  npm run mock   (escucha en http://localhost:3000/v1)
// Los datos viven en memoria: al reiniciar el servidor vuelven a los de ejemplo.

const http = require('http');

const PORT = 3000;
const BASE = '/v1';

// ---------- DATOS DE EJEMPLO ----------

const activityTypes = [
  { id: 1, name: 'BodyPump', 'number-monitors': 2 },
  { id: 2, name: 'Spinning', 'number-monitors': 1 },
  { id: 3, name: 'Pilates', 'number-monitors': 1 },
];

let monitors = [
  { id: 1, name: 'Miguel Goyena', email: 'miguel_goyena@cuatrovientos.org', phone: '643231413', photo: '' },
  { id: 2, name: 'Lurdes Dominguez', email: 'ldominguez@gmail.com', phone: '643231413', photo: '' },
  { id: 3, name: 'Joaquin Rodriguez', email: 'jrodri@hotmail.es', phone: '643231413', photo: '' },
  { id: 4, name: 'Lucia Rodriguez', email: 'lucia.rodriguez@gmail.com', phone: '654767676', photo: '' },
];

// Las actividades se guardan con ids (como ActivityNew)
// y se devuelven con el tipo y los monitores dentro (como Activity)
const today = new Date();
const day = today.getFullYear()
  + '-' + String(today.getMonth() + 1).padStart(2, '0')
  + '-' + String(today.getDate()).padStart(2, '0');

let activities = [
  { id: 1, activity_type_id: 2, monitors_id: [1], date_start: day + 'T10:00:00', date_end: day + 'T11:30:00' },
  { id: 2, activity_type_id: 1, monitors_id: [1, 4], date_start: day + 'T17:30:00', date_end: day + 'T19:00:00' },
];

let nextMonitorId = 5;
let nextActivityId = 3;

// ---------- UTILIDADES ----------

function send(res, status, body) {
  res.writeHead(status, {
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
  });
  res.end(body === undefined ? '' : JSON.stringify(body));
}

function sendError(res, status, code, description) {
  send(res, status, { code, description });
}

function readBody(req, callback) {
  let raw = '';
  req.on('data', chunk => (raw += chunk));
  req.on('end', () => {
    try {
      callback(raw ? JSON.parse(raw) : {});
    } catch (e) {
      callback(null);
    }
  });
}

function toActivity(a) {
  return {
    id: a.id,
    activity_type: activityTypes.find(t => t.id === a.activity_type_id),
    monitors: a.monitors_id.map(id => monitors.find(m => m.id === id)),
    date_start: a.date_start,
    date_end: a.date_end,
  };
}

// ---------- VALIDACIONES ----------

function validateMonitor(m) {
  if (!m.name || !m.name.trim()) return 'The name is mandatory';
  if (!m.email || !m.email.includes('@')) return 'The email is not valid';
  if (!m.phone || !String(m.phone).trim()) return 'The phone is mandatory';
  return null;
}

function validateActivity(a, currentId) {
  const type = activityTypes.find(t => t.id === a.activity_type_id);
  if (!type) return 'The activity type does not exist';

  if (!Array.isArray(a.monitors_id) || a.monitors_id.length !== type['number-monitors']) {
    return type.name + ' needs exactly ' + type['number-monitors'] + ' monitor(s)';
  }
  if (new Set(a.monitors_id).size !== a.monitors_id.length) {
    return 'A monitor cannot be repeated';
  }
  if (a.monitors_id.some(id => !monitors.find(m => m.id === id))) {
    return 'Some monitor does not exist';
  }
  if (!a.date_start || !a.date_end) return 'The dates are mandatory';

  const busy = activities.some(
    other => other.id !== currentId && other.date_start === a.date_start
  );
  if (busy) return 'There is already an activity in that time slot';

  return null;
}

// ---------- SERVIDOR ----------

const server = http.createServer((req, res) => {
  const url = new URL(req.url, 'http://localhost:' + PORT);
  const parts = url.pathname.split('/').filter(p => p !== '');   // ['v1', 'monitors', '3']
  console.log(req.method + ' ' + req.url);

  if (req.method === 'OPTIONS') {
    return send(res, 204);
  }
  if (parts[0] !== BASE.substring(1)) {
    return sendError(res, 404, 404, 'Not found');
  }

  const resource = parts[1];
  const id = parts[2] ? Number(parts[2]) : null;

  // ----- /activity-types -----
  if (resource === 'activity-types' && req.method === 'GET') {
    return send(res, 200, activityTypes);
  }

  // ----- /monitors -----
  if (resource === 'monitors') {
    if (req.method === 'GET' && id === null) {
      return send(res, 200, monitors);
    }

    if (req.method === 'POST' && id === null) {
      return readBody(req, body => {
        if (body === null) return sendError(res, 400, 20, 'Invalid JSON');
        const error = validateMonitor(body);
        if (error) return sendError(res, 400, 21, error);

        const monitor = {
          id: nextMonitorId++,
          name: body.name.trim(),
          email: body.email,
          phone: String(body.phone),
          photo: body.photo || '',
        };
        monitors.push(monitor);
        send(res, 200, monitor);
      });
    }

    if (req.method === 'PUT' && id !== null) {
      return readBody(req, body => {
        const index = monitors.findIndex(m => m.id === id);
        if (index === -1) return sendError(res, 404, 404, 'Monitor not found');
        if (body === null) return sendError(res, 400, 20, 'Invalid JSON');
        const error = validateMonitor(body);
        if (error) return sendError(res, 400, 21, error);

        monitors[index] = {
          id,
          name: body.name.trim(),
          email: body.email,
          phone: String(body.phone),
          photo: body.photo || '',
        };
        send(res, 200, monitors[index]);
      });
    }

    if (req.method === 'DELETE' && id !== null) {
      if (!monitors.find(m => m.id === id)) {
        return sendError(res, 404, 404, 'Monitor not found');
      }
      if (activities.some(a => a.monitors_id.includes(id))) {
        return sendError(res, 400, 22, 'No se puede borrar un monitor con actividades asignadas');
      }
      monitors = monitors.filter(m => m.id !== id);
      return send(res, 204);
    }
  }

  // ----- /activities -----
  if (resource === 'activities') {
    if (req.method === 'GET' && id === null) {
      const date = url.searchParams.get('date');      // dd-MM-yyyy
      let result = activities;

      if (date) {
        if (!/^\d{2}-\d{2}-\d{4}$/.test(date)) {
          return sendError(res, 400, 23, 'The date format is dd-MM-yyyy');
        }
        const iso = date.split('-').reverse().join('-');
        result = activities.filter(a => a.date_start.startsWith(iso));
      }
      return send(res, 200, result.map(toActivity));
    }

    if (req.method === 'POST' && id === null) {
      return readBody(req, body => {
        if (body === null) return sendError(res, 400, 20, 'Invalid JSON');
        const error = validateActivity(body, null);
        if (error) return sendError(res, 400, 24, error);

        const activity = {
          id: nextActivityId++,
          activity_type_id: body.activity_type_id,
          monitors_id: body.monitors_id,
          date_start: body.date_start,
          date_end: body.date_end,
        };
        activities.push(activity);
        send(res, 200, toActivity(activity));
      });
    }

    if (req.method === 'PUT' && id !== null) {
      return readBody(req, body => {
        const index = activities.findIndex(a => a.id === id);
        if (index === -1) return sendError(res, 404, 404, 'Activity not found');
        if (body === null) return sendError(res, 400, 20, 'Invalid JSON');
        const error = validateActivity(body, id);
        if (error) return sendError(res, 400, 24, error);

        activities[index] = {
          id,
          activity_type_id: body.activity_type_id,
          monitors_id: body.monitors_id,
          date_start: body.date_start,
          date_end: body.date_end,
        };
        send(res, 200, toActivity(activities[index]));
      });
    }

    if (req.method === 'DELETE' && id !== null) {
      if (!activities.find(a => a.id === id)) {
        return sendError(res, 404, 404, 'Activity not found');
      }
      activities = activities.filter(a => a.id !== id);
      return send(res, 204);
    }
  }

  sendError(res, 404, 404, 'Not found');
});

server.listen(PORT, () => {
  console.log('Mock API de 4V GYM en http://localhost:' + PORT + BASE);
});
