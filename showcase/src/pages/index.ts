import type { DemoPageModule } from "../lib/kit";
import * as ActionsPage from "./ActionsPage";
import * as ChartsPage from "./ChartsPage";
import * as ColorsPage from "./ColorsPage";
import * as DataPage from "./DataPage";
import * as FeedbackPage from "./FeedbackPage";
import * as FormsInputsPage from "./FormsInputsPage";
import * as FormsSelectionPage from "./FormsSelectionPage";
import * as HomePage from "./HomePage";
import * as IconsPage from "./IconsPage";
import * as InstallationPage from "./InstallationPage";
import * as LayoutPage from "./LayoutPage";
import * as MediaPage from "./MediaPage";
import * as NavigationPage from "./NavigationPage";
import * as OverlaysPage from "./OverlaysPage";
import * as PatternsPage from "./PatternsPage";
import * as ThemingPage from "./ThemingPage";
import * as TypographyPage from "./TypographyPage";
import * as UtilitiesPage from "./UtilitiesPage";

/** Slug → page module. Keys must match `navigation.ts`. */
export const pages: Record<string, DemoPageModule> = {
  "": HomePage,
  installation: InstallationPage,
  theming: ThemingPage,
  colors: ColorsPage,
  typography: TypographyPage,
  icons: IconsPage,
  actions: ActionsPage,
  "forms-inputs": FormsInputsPage,
  "forms-selection": FormsSelectionPage,
  layout: LayoutPage,
  feedback: FeedbackPage,
  overlays: OverlaysPage,
  data: DataPage,
  navigation: NavigationPage,
  media: MediaPage,
  patterns: PatternsPage,
  charts: ChartsPage,
  utilities: UtilitiesPage,
};
