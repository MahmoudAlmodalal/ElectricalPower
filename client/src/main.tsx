import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";

createRoot(document.getElementById("root")!).render(<App />);


// Static previews do not send analytics. A production owner can opt in with
// a public HTTPS endpoint and website ID; do not put credentials here.
const analyticsEndpoint = import.meta.env.VITE_ANALYTICS_ENDPOINT?.trim();
const analyticsWebsiteId = import.meta.env.VITE_ANALYTICS_WEBSITE_ID?.trim();
if (import.meta.env.PROD && analyticsEndpoint && analyticsWebsiteId) {
  try {
    const endpoint = new URL(analyticsEndpoint);
    if (endpoint.protocol === "https:" && !endpoint.username && !endpoint.password) {
      endpoint.pathname = endpoint.pathname.replace(/\/+$/, "") + "/umami";
      endpoint.search = "";
      endpoint.hash = "";
      const script = document.createElement("script");
      script.async = true;
      script.src = endpoint.href;
      script.dataset.websiteId = analyticsWebsiteId;
      document.head.append(script);
    }
  } catch {
    // A misconfigured analytics endpoint should not interrupt the page.
  }
}
