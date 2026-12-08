#!/usr/bin/env bun
import { Array, Effect, FileSystem, Number, Option, Order, pipe, Record, String } from "effect";
import { run } from "../shared/runner";

export const part1 = Effect.fn("Day01.part1")(function* (inputPath: string) {
    const fs = yield* FileSystem.FileSystem;
    const input = yield* fs.readFileString(inputPath);

    const ids = yield* pipe(
        String.linesIterator(input),
        Array.fromIterable,
        Array.groupBy((id) => id),
        Record.toEntries,
        Array.sortWith(([, group]) => group.length, Order.flip(Order.Number)),
        Array.take(3),
        Array.map(([key]) => Number.parse(key)),
        Option.all,
        Effect.fromOption,
    );

    return Number.multiplyAll(ids);
});

export const part2 = Effect.fn("Day01.part2")(function* (inputPath: string) {
    const fs = yield* FileSystem.FileSystem;
    const input = yield* fs.readFileString(inputPath);

    const ids = yield* pipe(
        String.linesIterator(input),
        Array.fromIterable,
        Array.groupBy((id) => id),
        Record.toEntries,
        Array.sortWith(([, group]) => group.length, Order.Number),
        Array.take(3),
        Array.map(([key]) => Number.parse(key)),
        Option.all,
        Effect.fromOption,
    );

    return Number.multiplyAll(ids);
});

if (import.meta.main) run(1, part1, part2);
