/**
 * Inline boot script, rendered in <head>. Runs before first paint so there is
 * no flash of the wrong theme. Only an explicit stored choice sets data-theme;
 * otherwise CSS light-dark() follows the OS (prefers-color-scheme) on its own.
 */
const SCRIPT = `(function(){try{var t=localStorage.getItem("theme");if(t==="light"||t==="dark"){document.documentElement.setAttribute("data-theme",t);}}catch(e){}})();`;

export function ThemeScript() {
  return <script dangerouslySetInnerHTML={{ __html: SCRIPT }} />;
}
