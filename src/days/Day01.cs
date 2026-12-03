#!/usr/bin/env -S dotnet --
#:include ../shared/Runner.cs
#:property StartupObject=AdventOfCode.Day01

namespace AdventOfCode;

public static class Day01
{
  public static Task<int> Main(string[] args) => Runner.Run(1, args, Part1, Part2);

  public static string Part1(string input) => throw new NotImplementedException();

  public static string Part2(string input) => throw new NotImplementedException();
}

#if DEBUG
public class Day01Tests
{
  [Test]
  public async Task Part1_example() => await Assert.That(Day01.Part1("abc")).IsEqualTo("3");

  [Test]
  public async Task Part2_example() => await Assert.That(Day01.Part2("a\nb\n")).IsEqualTo("2");
}
#endif
