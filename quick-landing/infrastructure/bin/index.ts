#!/usr/bin/env node
import * as cdk from "aws-cdk-lib";
import { config } from "../config";
import { LandingPagesStack } from "../lib/landing-pages-stack";

const app = new cdk.App();

const stack = new LandingPagesStack(app, "landing-pages-stack", {
  config,
  stackName: config.stackName,
  env: {
    account: config.account,
    region: config.region,
  },
});

cdk.Tags.of(stack).add("project", "business-it");
cdk.Tags.of(stack).add("service", config.serviceName);
cdk.Tags.of(stack).add("environment", config.envName);
cdk.Tags.of(stack).add("managed_by", "cdk");

app.synth();
