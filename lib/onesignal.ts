// OneSignal web push. The App ID is public by design; NEXT_PUBLIC_ONESIGNAL_APP_ID
// overrides it (for a staging app). The OneSignal dashboard app must use the
// "Custom Code" integration so OneSignal never shows its own prompts: the
// newsletter popup is the only thing that asks for permission.
// The service worker lives at /OneSignalSDKWorker.js (public/).
const APP_ID = process.env.NEXT_PUBLIC_ONESIGNAL_APP_ID || "69c86286-8af3-4579-91f2-f06ad56cec37";
const SCRIPT_SRC = "https://cdn.onesignal.com/sdks/web/v16/OneSignalSDK.page.js";

type OneSignalApi = {
  init: (options: Record<string, unknown>) => Promise<void>;
  Notifications: { permission: boolean; requestPermission: () => Promise<void> };
  User: { addEmail: (email: string) => void; addTag: (k: string, v: string) => void };
};
type Deferred = (os: OneSignalApi) => void | Promise<void>;
type OneSignalWindow = Window & { OneSignalDeferred?: Deferred[] };

// The OneSignal app only accepts its configured Site URL and throws on any
// other origin (localhost, deploy previews), so the SDK only loads there.
const PUSH_HOSTNAME = "beamxsolutions.com";
const isPushHost = () => typeof window !== "undefined" && window.location.hostname === PUSH_HOSTNAME;

let initialized = false;

/** Loads the SDK and initializes it once. Safe to call repeatedly. */
export function initOneSignal() {
  if (!isPushHost() || initialized) return;
  initialized = true;
  const w = window as OneSignalWindow;
  w.OneSignalDeferred = w.OneSignalDeferred || [];
  w.OneSignalDeferred.push(async (OneSignal) => { await OneSignal.init({ appId: APP_ID }); });
  const s = document.createElement("script");
  s.src = SCRIPT_SRC;
  s.defer = true;
  document.head.appendChild(s);
}

const isPushSupported = () =>
  "serviceWorker" in navigator && "PushManager" in window && "Notification" in window;

/**
 * Asks for push permission and attaches the email to the same OneSignal user.
 * Call it synchronously from the submit handler: Safari and Firefox only show
 * the permission dialog in response to a user gesture.
 */
export function requestPushWithEmail(email: string, firstName?: string) {
  if (!isPushHost()) return;
  initOneSignal();
  (window as OneSignalWindow).OneSignalDeferred!.push(async (OneSignal) => {
    OneSignal.User.addEmail(email);
    if (firstName) OneSignal.User.addTag("first_name", firstName);
    OneSignal.User.addTag("source", "site_optin");
    if (isPushSupported() && !OneSignal.Notifications.permission) {
      await OneSignal.Notifications.requestPermission();
    }
  });
}
