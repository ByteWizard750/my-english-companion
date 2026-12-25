import { useAccount } from "./account";
import { Preview } from "./preview";
import { useState, useEffect, lazy, Suspense } from "react";
import { Routes, Route, NavLink, Link, useLocation } from "react-router-dom";
import {
  House,
  MessagesSquare,
  RouteIcon,
  AudioLines,
  ChartNoAxesColumn,
  UserRound,
  Languages,
} from "lucide-react";
import { Settings, defaults, Dialog, Assistance } from "./ui";
import { Home, Journey, Progress, Profile } from "./Pages";
import { Welcome } from "./Welcome";
import { DailyQuiz } from "./DailyQuiz";
import { MayaClassroom } from "./MayaClassroom";
const Academy = lazy(() => import("./Academy"));
const Session = lazy(() => import("./Session"));
const tabs = [
  ["/", "Home", House],
  ["/journey", "Journey", RouteIcon],
  ["/tutor", "AI Tutor", MessagesSquare],
  ["/progress", "Progress", ChartNoAxesColumn],
  ["/profile", "Profile", UserRound],
] as const;
function readSettings() {
  try {
    const p = JSON.parse(localStorage.getItem("companion.display") || "{}");
    return {
      large: p.large === true,
      reduced: p.reduced === true,
      speed: ["0.75", "1", "1.25"].includes(p.speed) ? String(p.speed) : "1",
      mode: ["Bilingual", "Telugu-supported", "English-focused"].includes(
        p.mode,
      )
        ? String(p.mode)
        : "Bilingual",
    };
  } catch {
    return defaults;
  }
}
export function App() {
  const [drill, remember] =
    useState<React.ContextType<typeof Settings>["drill"]>(null);
  const { student, write } = useAccount();
  const [display, set] = useState(() => (student ? defaults : readSettings()));
  const prefs = student?.profile || display;
  const [local, setLocal] = useState(true);
  const [help, show] = useState(false);
  const loc = useLocation();
  useEffect(() => {
    document.documentElement.classList.toggle("large", prefs.large);
    document.documentElement.classList.toggle("still", prefs.reduced);
    if (student) return;
    try {
      localStorage.setItem("companion.display", JSON.stringify(prefs));
    } catch {
      setLocal(false);
    }
  }, [prefs]);
  useEffect(() => {
    window.scrollTo(0, 0);
    document.querySelector("main")?.focus({ preventScroll: true });
    document.title =
      (tabs.find((t) => t[0] === loc.pathname)?.[1] || "Practice") +
      " · My English Companion";
  }, [loc.key]);
  return (
    <Settings.Provider
      value={{
        prefs,
        drill,
        remember,
        update: (patch) => {
          if (student) void write("profile", patch);
          else set({ ...prefs, ...patch });
        },
      }}
    >
      <a className="skip" href="#content">
        Skip to content
      </a>
      <Preview>
        {!["/lesson", "/studio", "/activity", "/class"].includes(
          loc.pathname,
        ) &&
          !(loc.pathname === "/tutor" && loc.search) && (
            <header>
              <Link to="/welcome" className="brand">
                <span>
                  <AudioLines />
                </span>{" "}
                My English Companion
              </Link>
              <nav aria-label="Primary">
                {tabs.map(([to, label, Icon]) => (
                  <NavLink key={to} to={to}>
                    <Icon />
                    {label}
                  </NavLink>
                ))}
              </nav>
              <button
                className="language"
                aria-label="తెలుగు · Telugu assistance"
                onClick={() => show(true)}
              >
                <Languages />
                <span lang="te">తెలుగు</span>
              </button>
            </header>
          )}
        <main id="content" key={loc.key} tabIndex={-1}>
          {!local && <p role="status">Preferences apply to this tab only.</p>}
          <Suspense fallback={<p role="status">Opening practice…</p>}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/welcome" element={<Welcome />} />
              <Route path="/practise" element={<Journey />} />{" "}
              <Route
                path="/journey"
                element={student && !loc.search ? <Academy /> : <Journey />}
              />
              {["course", "class", "unit", "notebook"].map((page) => (
                <Route key={page} path={"/" + page} element={<Academy />} />
              ))}
              <Route path="/progress" element={<Progress />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="/quiz" element={<DailyQuiz />} />
              <Route path="/maya" element={<MayaClassroom />} />
              {["lesson", "studio", "activity", "tutor"].map((path) => (
                <Route
                  key={path}
                  path={"/" + path}
                  element={<Session page={path} />}
                />
              ))}
              <Route
                path="*"
                element={
                  <>
                    <h1>Page unavailable</h1>
                    <Link className="primary" to="/">
                      Return home
                    </Link>
                  </>
                }
              />
            </Routes>
          </Suspense>
        </main>
        {help && (
          <Dialog title="Language assistance" close={() => show(false)}>
            <Assistance />
            <button className="primary" onClick={() => show(false)}>
              Done
            </button>
          </Dialog>
        )}
      </Preview>
    </Settings.Provider>
  );
}
