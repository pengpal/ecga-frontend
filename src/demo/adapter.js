// Demo mode: answers the API calls inside the browser, so the site runs
// without the backend. Data stays in sessionStorage and disappears when the
// tab closes. The replies follow ecga-backend.
import seed from "./seed.json";

const KEY = "ecga-demo";
const nurseFields = ["n_id", "ID", "n_fname", "n_lname", "username"];

const daysAgo = days => {
  const date = new Date();
  date.setDate(date.getDate() - days);
  const two = number => String(number).padStart(2, "0");
  return [date.getFullYear(), two(date.getMonth() + 1), two(date.getDate())].join("-");
};

function firstData() {
  const data = JSON.parse(JSON.stringify(seed));
  data.users.forEach(user => {
    user.service_date = daysAgo(user.service_days_ago);
    delete user.service_days_ago;
  });
  data.results.forEach(result => {
    result.result_date = daysAgo(result.days_ago);
    delete result.days_ago;
  });
  return data;
}

function load() {
  const saved = sessionStorage.getItem(KEY);
  return saved ? JSON.parse(saved) : firstData();
}

function pick(object, fields) {
  return fields.reduce((all, name) => ({ ...all, [name]: object[name] }), {});
}

const ok = data => ({ status: 200, data });
const bad = data => ({ status: 400, data });

function handle(db, method, path, body, params) {
  const [resource, id, sub] = path.split("/");
  const number = Number(id);
  const nurse = db.nurses.find(n => n.n_id === db.loggedIn) || db.nurses[0];
  const withNurse = user => ({
    ...user,
    ...pick(db.nurses.find(n => n.n_id === user.n_id) || nurse, [
      "n_id",
      "n_fname",
      "n_lname"
    ])
  });
  const latest = u_id =>
    db.results.filter(r => r.u_id === u_id).slice(-1)[0] || {
      result_id: null,
      result: null,
      result_date: null
    };

  if (resource === "login") {
    if (method === "post") {
      const found = db.nurses.find(
        n => n.username === body.username && n.password === body.password
      );
      if (!found) {
        return {
          status: 500,
          data: "Error: Incorrect username or password"
        };
      }
      db.loggedIn = found.n_id;
      return ok({ message: "login complete!", token: "demo" });
    }
    if (method === "get" && sub === "me") return ok(pick(nurse, nurseFields));
    if (method === "delete") return ok("logout complete!");
  }

  if (resource === "nurse") {
    if (method === "post") {
      if (db.nurses.some(n => n.username === body.username)) {
        return bad({ details: { message: "This username is already taken" } });
      }
      db.nurses.push({
        n_id: Math.max(...db.nurses.map(n => n.n_id)) + 1,
        ID: "ว" + body.id,
        ...pick(body, ["n_fname", "n_lname", "username", "password"])
      });
      return ok("nurse register complete!");
    }
    if (method === "put") {
      if (body.old_password !== nurse.password) {
        return bad({ details: { message: "Incorrect password" } });
      }
      Object.assign(nurse, pick(body, ["n_fname", "n_lname", "username"]), {
        password: body.new_password
      });
      return ok({ message: `update nurse id : ${id} complete!` });
    }
  }

  if (resource === "users") {
    if (method === "get" && !id) {
      const search = params.search || "";
      return ok(
        db.users
          .filter(u => u.u_fname.includes(search) || u.u_lname.includes(search))
          .map(u => ({ ...withNurse(u), ...latest(u.u_id), u_id: u.u_id }))
      );
    }
    if (method === "get") {
      const user =
        id === "last"
          ? db.users[db.users.length - 1]
          : db.users.find(u => u.u_id === number);
      return ok(user ? [withNurse(user)] : []);
    }
    const gender = { 1: "Female", 2: "Male" }[body.gender] || body.gender;
    if (method === "post") {
      if (!body.u_fname || !body.u_lname || !gender) {
        return bad({ message: "Name and gender are required" });
      }
      if (
        db.users.some(
          u => u.u_fname === body.u_fname && u.u_lname === body.u_lname
        )
      ) {
        return bad({ message: "Cannot register, already have user" });
      }
      const u_id = Math.max(0, ...db.users.map(u => u.u_id)) + 1;
      db.users.push({
        ...body,
        gender,
        u_id,
        HN: String(u_id).padStart(9, "0"),
        service_date: daysAgo(0)
      });
      return ok("users register complete!");
    }
    if (method === "put") {
      const user = db.users.find(u => u.u_id === number);
      Object.assign(user, body, { gender, n_id: user.n_id });
      return ok(`update user id : ${id} complete!`);
    }
    if (method === "delete") {
      if (db.results.some(r => r.u_id === number)) {
        return bad({ message: "Cannot delete, This user have result" });
      }
      db.users = db.users.filter(u => u.u_id !== number);
      return ok(`delete user id : ${id} complete!`);
    }
  }

  if (resource === "result") {
    if (method === "get" && id === "user") {
      const user = db.users.find(u => u.u_id === Number(sub));
      return ok(
        db.results
          .filter(r => r.u_id === Number(sub))
          .map(r => ({ ...withNurse(user), ...r }))
      );
    }
    if (method === "post") {
      const today = daysAgo(0);
      if (
        db.results.some(r => r.u_id === body.u_id && r.result_date === today)
      ) {
        return bad({ message: "Cannot add duplicate result" });
      }
      db.results.push({
        result_id: Math.max(0, ...db.results.map(r => r.result_id)) + 1,
        u_id: body.u_id,
        result: body.result,
        result_date: today
      });
      return ok("add result complete!");
    }
  }

  if (resource === "ans") {
    if (method === "get") {
      const result = db.results.find(r => r.result_id === number);
      const user = db.users.find(u => u.u_id === result.u_id);
      return ok({ user: { ...user, ...result }, ans: db.answers[number] });
    }
    if (method === "post") {
      db.answers[db.results[db.results.length - 1].result_id] = body;
      return ok("add ans complete!");
    }
  }

  return { status: 404, data: { message: "Not in the demo" } };
}

export default function demoAdapter(config) {
  const db = load();
  const path = config.url.replace(/^.*\/api\//, "").replace(/\/$/, "");
  const body = config.data ? JSON.parse(config.data) : {};
  const reply = handle(db, config.method, path, body, config.params || {});
  sessionStorage.setItem(KEY, JSON.stringify(db));

  const response = { ...reply, statusText: "", headers: {}, config };
  if (reply.status < 400) return Promise.resolve(response);
  const error = new Error(`Request failed with status code ${reply.status}`);
  return Promise.reject(Object.assign(error, { config, response }));
}
