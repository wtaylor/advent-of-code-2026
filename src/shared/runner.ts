// TypeScript (Effect) counterpart to Runner.cs
import { BunFileSystem, BunRuntime } from "@effect/platform-bun";
import { Console, Data, Effect } from "effect";
import type { FileSystem } from "effect/FileSystem";

/// A part reads its own input via FileSystem; BunFileSystem.layer is provided by the runner.
export type Part<E = never> = (inputPath: string) => Effect.Effect<string | number, E, FileSystem>;

const usage = "usage: <1|2> [input-path]";

export class UsageError extends Data.TaggedError("UsageError")<{ readonly message: string }> {}

/// `<1|2> [input-path]` solves that part; input-path defaults to inputs/{day:00}.txt
/// (relative paths resolve against the current working directory).
export const program = <E1, E2>(day: number, part1: Part<E1>, part2: Part<E2>, args: ReadonlyArray<string>) =>
    Effect.gen(function* () {
        const [part, path] = args;

        if (part === undefined) return yield* new UsageError({ message: usage });
        if (part !== "1" && part !== "2") return yield* new UsageError({ message: `unknown part '${part}'\n${usage}` });

        const inputPath = path ?? `inputs/${String(day).padStart(2, "0")}.txt`;
        const answer = yield* part === "1" ? part1(inputPath) : part2(inputPath);
        yield* Console.log(String(answer));
    }).pipe(Effect.withSpan("run"));

/// Entry point for a day file: provides BunFileSystem and runs with BunRuntime,
/// which reports any failure and exits non-zero.
export const run = <E1, E2>(day: number, part1: Part<E1>, part2: Part<E2>) =>
    Effect.sync(() => Bun.argv.slice(2)).pipe(
        Effect.flatMap((args) => program(day, part1, part2, args)),
        Effect.provide(BunFileSystem.layer),
        BunRuntime.runMain,
    );
