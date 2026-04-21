# Skills in Agent Frameworks

## How Agent Frameworks Use Skills

```
┌─────────────────────────────────────────────────────────────────────┐
│              AGENT FRAMEWORK LANDSCAPE (2026)                        │
│                                                                      │
│  Framework        │ Skills Concept      │ MCP │ Language │ Stars     │
│  ─────────────────┼─────────────────────┼─────┼──────────┼────────── │
│  LangChain/       │ SKILL.md (native)   │ Yes │ Python,  │ 100k+    │
│  LangGraph        │ + Tools             │     │ JS       │           │
│  ─────────────────┼─────────────────────┼─────┼──────────┼────────── │
│  CrewAI           │ Role + Goal +       │ Yes │ Python   │ 25k+     │
│                   │ Backstory + Tools   │     │          │           │
│  ─────────────────┼─────────────────────┼─────┼──────────┼────────── │
│  Semantic Kernel  │ Code plugins with   │ Yes │ C#, Py,  │ 27k+     │
│  (Microsoft)      │ annotations         │     │ Java     │           │
│  ─────────────────┼─────────────────────┼─────┼──────────┼────────── │
│  AutoGPT          │ Tool plugins        │ Partial │ Python │ 167k+  │
│  ─────────────────┼─────────────────────┼─────┼──────────┼────────── │
│  AutoGen          │ Multi-agent roles   │ Yes │ Python,  │ 40k+     │
│  (Microsoft)      │ + function defs     │     │ .NET     │           │
│  ─────────────────┼─────────────────────┼─────┼──────────┼────────── │
│  Goose (Block)    │ Native SKILL.md     │ Yes │ Rust     │ 15k+     │
│  ─────────────────┼─────────────────────┼─────┼──────────┼────────── │
│  OpenHands        │ SKILL.md support    │ Yes │ Python   │ 10k+     │
│  ─────────────────┼─────────────────────┼─────┼──────────┼────────── │
│  MetaGPT          │ Software roles      │ Partial │ Python │ 45k+  │
│                   │ (PM, Eng, QA)       │     │          │           │
└─────────────────────────────────────────────────────────────────────┘
```

## LangChain + Skills

LangChain's implementation combines Agent Skills with LangChain Tools:

```python
# LangChain agent with skills
from langchain.agents import AgentExecutor
from langchain.skills import SkillLoader

# Load skills from directory (only metadata at first)
skill_loader = SkillLoader("./skills/")

# Skills are discovered at runtime
# When the agent needs a skill, the full SKILL.md loads
agent = AgentExecutor(
    llm=model,
    tools=tools,
    skills=skill_loader.get_skills(),
)
```

## CrewAI Approach

CrewAI uses **roles** as its skills concept:

```python
from crewai import Agent, Task, Crew

# Each agent has a "skill set" defined by role + goal + backstory
researcher = Agent(
    role="Senior Research Analyst",
    goal="Find comprehensive market data",
    backstory="Expert at analyzing market trends with 10 years experience",
    tools=[search_tool, web_tool],
)

writer = Agent(
    role="Technical Writer",
    goal="Create clear, engaging reports",
    backstory="Award-winning tech journalist",
    tools=[file_tool],
)

crew = Crew(
    agents=[researcher, writer],
    tasks=[research_task, writing_task],
)
```

## Semantic Kernel Plugins

Code-defined "skills" via annotated functions:

```csharp
// C# Semantic Kernel plugin
public class WeatherPlugin
{
    [KernelFunction("get_weather")]
    [Description("Get current weather for a city")]
    public async Task<string> GetWeather(
        [Description("City name")] string city)
    {
        // Actual API call
        return await weatherApi.GetCurrentWeather(city);
    }
}

// Register as a plugin
kernel.Plugins.AddFromType<WeatherPlugin>();
```

## The Key Insight

```
  Different frameworks, same two needs:

  ┌──────────────────────────────────────────────────────────────┐
  │                                                               │
  │  EVERY agent framework needs:                                 │
  │                                                               │
  │  1. KNOWLEDGE — What the agent knows                          │
  │     (Prompt injection, instructions, context)                 │
  │     ↳ Agent Skills, system prompts, roles                     │
  │                                                               │
  │  2. CAPABILITIES — What the agent can do                      │
  │     (Executable functions, tool access)                        │
  │     ↳ MCP, LangChain tools, SK plugins, function calling     │
  │                                                               │
  │  The industry is converging on:                               │
  │  • SKILL.md for knowledge (Agent Skills standard)              │
  │  • MCP for capabilities (Model Context Protocol)               │
  │                                                               │
  └──────────────────────────────────────────────────────────────┘
```

## What's Next?

You've completed the Skills deep dive. Continue to:
- [../04-demos/](../04-demos/) to build real MCP servers and skills
- [../05-playground/](../05-playground/) for guided exercises
