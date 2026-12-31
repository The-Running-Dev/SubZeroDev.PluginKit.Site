const gh = "https://github.com";

export const site = {
    name: "plugin-kit", title: "PluginKit", group: "Developer Tools",
    card: "Ready-made .NET and Node packages for apps that load plugins, and for people who write them.",
    headline: "Plugins Without Writing the Plumbing Twice",
    source: `${gh}/AbsoluteZeroDev/SubZeroDev.PluginKit`, licence: "MIT",
    intro: "PluginKit implements the SubZeroDev Plugin Contract once, so each app that hosts plugins and each plugin author does not have to. The contract is the rules. This is the code.",
    status: "Version 0.3.2 on NuGet and npm.",
    picture: (h) => h.flow(["Discover", "Validate", "Resolve", "Activate", "Invoke", "Deactivate"], "The plugin lifecycle. Inspect is available alongside it."),
    overview: (h) => [
      h.part("What It Does", [
        "Runs nothing from a package until it is called, after checking its files, identity and permissions.",
        "Installs each version into a read-only folder and switches the active set in one step.",
        "Runs each plugin as a separate process, with timeouts and cancellation.",
        "Lets .NET and Node hosts share one plugin store.",
      ]),
      h.part("Limits", [
        "The Windows process helper used by the Node host is not signed, so endpoint protection may block it.",
        "On Linux and macOS, hosts on 0.2.0 or earlier must not share a plugin store with newer ones.",
      ]),
    ].join(""),
    docs: (h) => [
      h.head("Packages"),
      h.table([
        ["SubZeroDev.PluginKit.Abstractions", "Contract model and schemas. Hosts and authors."],
        ["SubZeroDev.PluginKit.Hosting", "Discovery, verification, installs and invocation. Hosts."],
        ["SubZeroDev.PluginKit.Authoring", "The command-line surface, artifacts and logging. Authors."],
        ["@subzerodevelopment/plugin-kit", "The Node version, for authors and hosts. Node 22 or later."],
      ]),
      h.head("Write a Plugin in .NET"),
      h.code("dotnet add package SubZeroDev.PluginKit.Authoring", ".NET 10."),
      h.code(`var app = PluginApp.FromManifestFile()
    .Command("summarize", async context =>
    {
        var report = context.GetInput<Report>();
        await context.Artifacts.WriteTextAsync("summary", "summary.md", Summarize(report));
        return CommandResult.Success("Summarized the report.", new { lines = report.Lines.Count });
    });

return await app.RunAsync(args);`, "Report and Summarize are your own."),
      h.head("Write a Plugin in Node"),
      h.code("npm install @subzerodevelopment/plugin-kit"),
      h.code(`import { CommandResult, PluginApp } from '@subzerodevelopment/plugin-kit';

const app = PluginApp.fromManifestFile() // plugin.json beside the entry script
  .command('report', async (context) => {
    if (!context.dryRun) {
      await context.artifacts.writeText('report', 'report.txt', \`# \${context.input.title}\\n\`);
    }
    return CommandResult.success('Wrote the report.', { lines: 1 });
  });

process.exitCode = await app.run(process.argv.slice(2));`),
      h.head("A Working Example"),
      h.p("The repository has a sample host, a small notes app, and a word-counting plugin for it."),
    ].join(""),
  };
