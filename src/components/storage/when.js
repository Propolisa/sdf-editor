// a time as a status line shows it: the clock today, else the date too
export function when(ms) {
  if (!ms) return "never"
  const d = new Date(ms), today = new Date().toDateString() === d.toDateString()
  return today ? d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) : d.toLocaleString([], { dateStyle: "medium", timeStyle: "short" })
}

export const SYNC = {
  "in-sync": { icon: "mdi-check-circle-outline", color: "positive", text: "Synced" },
  syncing: { icon: "mdi-sync", color: "primary", text: "Syncing", spin: true },
  behind: { icon: "mdi-sync", color: "grey-7", text: "Waiting to sync" },
  conflict: { icon: "mdi-alert-outline", color: "warning", text: "Conflict" },
  "needs-permission": { icon: "mdi-folder-lock-outline", color: "warning", text: "Needs permission" },
  unavailable: { icon: "mdi-folder-alert-outline", color: "negative", text: "Unavailable" },
}

export const BACKENDS = {
  browser: { icon: "mdi-web", label: "Browser storage" },
  folder: { icon: "mdi-folder-outline", label: "Folder on disk" },
  memory: { icon: "mdi-memory", label: "Memory only" },
}

export const SAVE = { saved: "Saved", unsaved: "Unsaved", saving: "Saving", error: "Not saved" }
