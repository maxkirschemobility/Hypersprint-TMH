import { beta } from "./beta";
import { prod } from "./prod";
import type { LandingPagesConfig } from "./types";

const env = process.env.CDK_ENV ?? "prod";

export const config: LandingPagesConfig = env === "beta" ? beta : prod;
