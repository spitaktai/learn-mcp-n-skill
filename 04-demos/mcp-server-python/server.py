"""
Demo MCP Server: Calculator

This server demonstrates the FastMCP high-level API in Python.
It exposes tools, resources, and prompts with minimal boilerplate.

Run with:
  python server.py              # stdio transport
  mcp dev server.py             # MCP Inspector
  mcp install server.py         # Install in Claude Desktop
"""

from mcp.server.fastmcp import FastMCP

# Create the server
mcp = FastMCP("calculator-server")

# --- In-memory history ---
history: list[dict] = []


# --- TOOL: calculate ---
# The decorator + type hints generate the input schema automatically.

@mcp.tool()
def calculate(expression: str) -> str:
    """
    Evaluate a mathematical expression safely.

    Args:
        expression: A math expression like "2 + 3 * 4" or "sqrt(16)"
    """
    import math

    # Safe evaluation with math functions available
    allowed_names = {
        name: getattr(math, name)
        for name in dir(math)
        if not name.startswith("_")
    }
    allowed_names.update({"abs": abs, "round": round, "min": min, "max": max})

    try:
        result = eval(expression, {"__builtins__": {}}, allowed_names)
        history.append({"expression": expression, "result": str(result)})
        return f"{expression} = {result}"
    except Exception as e:
        return f"Error evaluating '{expression}': {e}"


# --- TOOL: convert_units ---

@mcp.tool()
def convert_units(value: float, from_unit: str, to_unit: str) -> str:
    """
    Convert between common units.

    Args:
        value: The numeric value to convert
        from_unit: Source unit (e.g., "km", "miles", "celsius", "fahrenheit")
        to_unit: Target unit
    """
    conversions = {
        ("km", "miles"): lambda v: v * 0.621371,
        ("miles", "km"): lambda v: v * 1.60934,
        ("celsius", "fahrenheit"): lambda v: v * 9 / 5 + 32,
        ("fahrenheit", "celsius"): lambda v: (v - 32) * 5 / 9,
        ("kg", "lbs"): lambda v: v * 2.20462,
        ("lbs", "kg"): lambda v: v * 0.453592,
        ("meters", "feet"): lambda v: v * 3.28084,
        ("feet", "meters"): lambda v: v * 0.3048,
    }

    key = (from_unit.lower(), to_unit.lower())
    if key in conversions:
        result = conversions[key](value)
        entry = f"{value} {from_unit} = {result:.4f} {to_unit}"
        history.append({"expression": entry, "result": str(result)})
        return entry
    else:
        available = ", ".join(f"{a}->{b}" for a, b in conversions)
        return f"Unsupported conversion: {from_unit} -> {to_unit}. Available: {available}"


# --- RESOURCE: calc://history ---

@mcp.resource("calc://history")
def get_history() -> str:
    """Get the calculation history as JSON."""
    import json

    return json.dumps(history, indent=2)


# --- PROMPT: explain_math ---

@mcp.prompt()
def explain_math(topic: str) -> str:
    """
    Generate a prompt to explain a math concept.

    Args:
        topic: The math concept to explain (e.g., "derivatives", "matrix multiplication")
    """
    return f"""Please explain the mathematical concept of "{topic}" in a clear,
step-by-step way. Include:

1. A simple definition
2. Why it's useful
3. A worked example
4. Common mistakes to avoid

Use LaTeX notation for formulas where helpful."""


# --- Run the server ---

if __name__ == "__main__":
    mcp.run()
