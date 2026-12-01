import { prepareLanguage } from "./language";

void prepareLanguage()
  .then(() => import("./portfolio"))
  .catch((error) => console.error("Unable to initialize the portfolio", error));
