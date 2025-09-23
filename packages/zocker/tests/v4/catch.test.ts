import { describe } from "vitest";
import { z } from "zod/v4";
import { test_schema_generation } from "./utils";

const catch_schemas = {
	catch: z.enum(["a", "b", "c"]).catch("a"),
} as const;

describe("Catch generation", () => {
	test_schema_generation(catch_schemas);
});
