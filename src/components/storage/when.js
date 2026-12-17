import { CircleCheck, RefreshCw, TriangleAlert, FolderLock, FolderX, Globe, FolderSync, MemoryStick } from "lucide-vue-next"

// a time as a status line shows it: the clock today, else the date too
export function when(ms) {
  if (!ms) return "never"
  const d = new Date(ms), today = new Date().toDateString() === d.toDateString()
  return today ? d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) : d.toLocaleString([], { dateStyle: "medium", timeStyle: "short" })
}

const UNITS = [["year", 31536e6], ["month", 2592e6], ["week", 6048e5], ["day", 864e5], ["hour", 36e5], ["minute", 6e4]]
const relative = new Intl.RelativeTimeFormat([], { numeric: "auto" })
// a time as how long ago: "just now", "5 minutes ago", "yesterday"
export function ago(ms) {
  if (!ms) return "never"
  const past = Date.now() - ms
  const [unit, size] = UNITS.find(([, size]) => past >= size) ?? []
  return unit ? relative.format(-Math.floor(past / size), unit) : "just now"
}

export const SYNC = {
  "in-sync": { icon: CircleCheck, color: "var(--q-positive)", text: "Synced" },
  syncing: { icon: RefreshCw, color: "var(--q-primary)", text: "Syncing", spin: true },
  behind: { icon: RefreshCw, color: "#9aa0a6", text: "Waiting to sync" },
  conflict: { icon: TriangleAlert, color: "var(--q-warning)", text: "Conflict" },
  "needs-permission": { icon: FolderLock, color: "var(--q-warning)", text: "Needs permission" },
  unavailable: { icon: FolderX, color: "var(--q-negative)", text: "Unavailable" },
}

export const BACKENDS = {
  browser: { icon: Globe, label: "Browser storage" },
  folder: { icon: FolderSync, label: "Folder on disk" },
  memory: { icon: MemoryStick, label: "Memory only" },
}

export const SAVE = { saved: "Saved", unsaved: "Unsaved", saving: "Saving", error: "Not saved" }
