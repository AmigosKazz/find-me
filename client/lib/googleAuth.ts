const GSI_SRC = "https://accounts.google.com/gsi/client";

type GsiInitConfig = {
  client_id: string;
  callback: (response: { credential: string }) => void;
  auto_select?: boolean;
  cancel_on_tap_outside?: boolean;
};

type GsiButtonConfig = {
  type?: "standard" | "icon";
  theme?: "outline" | "filled_blue" | "filled_black";
  size?: "small" | "medium" | "large";
  text?: "signin_with" | "signup_with" | "continue_with" | "signin";
  shape?: "rectangular" | "pill" | "circle" | "square";
  width?: number;
  logo_alignment?: "left" | "center";
};

type GsiId = {
  initialize: (config: GsiInitConfig) => void;
  renderButton: (parent: HTMLElement, options: GsiButtonConfig) => void;
  cancel: () => void;
};

declare global {
  interface Window {
    google?: { accounts?: { id?: GsiId } };
  }
}

let scriptPromise: Promise<void> | null = null;

export function loadGoogleScript(): Promise<void> {
  if (typeof window === "undefined") {
    return Promise.reject(new Error("GSI unavailable on server"));
  }
  if (scriptPromise) return scriptPromise;

  scriptPromise = new Promise((resolve, reject) => {
    if (document.querySelector(`script[src="${GSI_SRC}"]`)) {
      resolve();
      return;
    }
    const script = document.createElement("script");
    script.src = GSI_SRC;
    script.async = true;
    script.defer = true;
    script.onload = () => resolve();
    script.onerror = () => {
      scriptPromise = null;
      reject(new Error("Failed to load Google Identity Services"));
    };
    document.head.appendChild(script);
  });

  return scriptPromise;
}

export function getGoogleClientId(): string | undefined {
  return process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID;
}

export function renderGoogleButton(
  container: HTMLElement,
  onCredential: (idToken: string) => void,
  options?: GsiButtonConfig,
): Promise<void> {
  const clientId = getGoogleClientId();
  if (!clientId) {
    return Promise.reject(new Error("NEXT_PUBLIC_GOOGLE_CLIENT_ID not set"));
  }
  return loadGoogleScript().then(() => {
    const gsi = window.google?.accounts?.id;
    if (!gsi) throw new Error("GSI not available");
    gsi.initialize({
      client_id: clientId,
      callback: (res) => {
        if (res?.credential) onCredential(res.credential);
      },
      auto_select: false,
      cancel_on_tap_outside: true,
    });
    container.innerHTML = "";
    gsi.renderButton(container, {
      type: "standard",
      theme: "outline",
      size: "large",
      text: "continue_with",
      shape: "pill",
      logo_alignment: "left",
      width: Math.min(container.offsetWidth || 320, 400),
      ...options,
    });
  });
}
