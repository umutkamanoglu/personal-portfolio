export type IconName =
  | "arrow"
  | "up"
  | "down"
  | "download"
  | "mail"
  | "code"
  | "server"
  | "layers"
  | "search"
  | "check"
  | "close";

const paths: Record<IconName, string> = {
  arrow: "M5 19 19 5M5 5h14v14",
  up: "m6 11 6-6 6 6M12 5v14",
  down: "m6 13 6 6 6-6M12 5v14",
  download: "M12 3v12m-4-4 4 4 4-4M5 16v5h14v-5",
  mail: "M4 5h16v14H4zM4 6l8 6 8-6",
  code: "m8 6-6 6 6 6m8-12 6 6-6 6M14 4l-4 16",
  server: "M4 3h16v7H4zM4 14h16v7H4zM7 6.5h.01M7 17.5h.01M11 6.5h6m-6 11h6",
  layers: "m12 3 10 5-10 5L2 8zM2 12l10 5 10-5M2 16l10 5 10-5",
  search: "M16 16 21 21M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0",
  check: "m5 12 4 4L19 6",
  close: "m6 6 12 12M18 6 6 18",
};

export function Icon({ name }: { name: IconName }) {
  return (
    <svg
      className="icon"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={paths[name]} />
    </svg>
  );
}
