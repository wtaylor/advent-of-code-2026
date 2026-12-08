#!/usr/bin/env -S dotnet --
#:include ../shared/Runner.cs
#:property StartupObject=AdventOfCode.Day01

namespace AdventOfCode;

public static class Day01
{
    public static Task<int> Main(string[] args) => Runner.Run(1, args, Part1, Part2);

    public static async Task<string> Part1(string inputPath)
    {
        var solve = await File.ReadLinesAsync(inputPath)
            .GroupBy(id => id)
            .OrderByDescending(g => g.Count())
            .Take(3)
            .Select(g => int.Parse(g.Key))
            .AggregateAsync((id, acc) => acc * id);

        return solve.ToString();
    }

    public static async Task<string> Part2(string inputPath)
    {
        var solve = await File.ReadLinesAsync(inputPath)
            .GroupBy(id => id)
            .OrderBy(g => g.Count())
            .Take(3)
            .Select(g => int.Parse(g.Key))
            .AggregateAsync((id, acc) => acc * id);

        return solve.ToString();
    }
}
