import { InstanceofGeneratorDefinition } from "../zocker.js";
import { RecursionLimitReachedException } from "../exceptions.js";
import { Generator, generate } from "../generate.js";
import * as z from "zod/v4/core";

const generator: Generator<z.$ZodCatch<any>> = (schema, ctx) => {
	// For generation, we should always generate from the inner type
	// The catch value is only used during parsing when validation fails
	try {
		return generate(schema._zod.def.innerType, ctx);
	} catch (e) {
		if (e instanceof RecursionLimitReachedException) {
			// If we hit recursion limit, return the catch value as fallback
			const catchValue = schema._zod.def.catchValue;
			if (typeof catchValue === "function") {
				const mockCtx = {
					path: ctx.path,
					error: { issues: [] },
					input: undefined,
					value: undefined,
					issues: []
				};
				return catchValue(mockCtx);
			}
			return catchValue;
		} else {
			throw e;
		}
	}
};

export const CatchGenerator: InstanceofGeneratorDefinition<z.$ZodCatch<any>> = {
	schema: z.$ZodCatch as any,
	generator: generator,
	match: "instanceof"
};
