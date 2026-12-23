import { insertRow } from "./rest.js";

const cut = (v, n) => String(v ?? "").slice(0, n);

export const sendMessage = (d) =>
  insertRow("messages", {
    name: cut(d.name, 200),
    email: cut(d.email, 200),
    subject: cut(d.subject, 200),
    message: cut(d.message, 5000),
  });

export const sendApplication = (d) =>
  insertRow("applications", {
    job_id: cut(d.jobId, 100),
    job_title: cut(d.jobTitle, 300),
    name: cut(d.name, 200),
    email: cut(d.email, 200),
    link: cut(d.link, 500),
    note: cut(d.note, 3000),
  });
