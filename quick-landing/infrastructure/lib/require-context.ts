import type { Construct } from "constructs";

export function requireContext(scope: Construct, key: string): string {
  const value = scope.node.tryGetContext(key) as string | undefined;
  if (!value) {
    throw new Error(
      `CDK context "${key}" is required (pass it with -c ${key}=<value>).`,
    );
  }
  return value;
}
