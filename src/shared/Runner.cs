namespace AdventOfCode;

// AI generated helper class to enable tests and code to be colocated in the same file
public static class Runner
{
  const string Usage = "usage: <1|2> [input-path] | test [tunit options] (Debug builds only)";

  /// `<1|2> [input-path]` solves that part; input-path defaults to inputs/{day:00}.txt
  /// (relative paths resolve against the current working directory).
  /// `test [tunit options]` runs the TUnit tests (Debug builds only).
  public static async Task<int> Run(int day, string[] args, Func<string, string> part1, Func<string, string> part2)
  {
#if DEBUG
    if (args is ["test", .. var testArgs])
      return await MicrosoftTestingPlatformApplication.RunAsync(testArgs);
#endif

    if (args is not [var part, .. var rest])
    {
      Console.Error.WriteLine(Usage);
      return 1;
    }

    if (part is not ("1" or "2"))
    {
      Console.Error.WriteLine($"unknown part '{part}'\n{Usage}");
      return 1;
    }

    var inputPath = rest is [var path, ..] ? path : Path.Combine("inputs", $"{day:00}.txt");
    var input = File.ReadAllText(inputPath);
    Console.WriteLine(part == "1" ? part1(input) : part2(input));
    return 0;
  }
}
