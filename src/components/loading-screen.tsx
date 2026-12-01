export function LoadingScreen({ locale }: { locale: "tr" | "en" }) {
  return (
    <div
      className="boot-screen"
      role="status"
      aria-live="polite"
      aria-label={
        locale === "tr" ? "Portfolyo yükleniyor" : "Loading portfolio"
      }
    >
      <svg
        className="boot-logo"
        viewBox="0 0 80 80"
        fill="none"
        aria-hidden="true"
      >
        <path d="M16 22v24c0 16 22 16 22 0V22M49 14v50M50 43l17-21M50 43l18 21" />
      </svg>
      <span className="boot-name">Umut Kamanoğlu</span>
      <span className="boot-track" aria-hidden="true">
        <i />
      </span>
    </div>
  );
}
