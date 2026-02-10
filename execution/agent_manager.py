import os
import argparse
import sys
from typing import Optional

# Configuration
DIRECTIVES_DIR = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "directives")

def list_agents():
    """Lists available agent directives."""
    if not os.path.exists(DIRECTIVES_DIR):
        print(f"Error: Directives directory not found at {DIRECTIVES_DIR}")
        return []
    
    files = [f for f in os.listdir(DIRECTIVES_DIR) if f.endswith(".md")]
    return sorted(files)

def load_directive(agent_file: str) -> str:
    """Reads the content of an agent directive file."""
    path = os.path.join(DIRECTIVES_DIR, agent_file)
    if not os.path.exists(path):
        raise FileNotFoundError(f"Directive file not found: {path}")
    
    with open(path, "r", encoding="utf-8") as f:
        return f.read()

def run_agent(agent_name: str, user_input: str):
    """
    Simulates running an agent.
    In a real scenario, this would call an LLM API (Gemini/OpenAI/Claude).
    """
    agent_file = f"agent_{agent_name}.md" if not agent_name.startswith("agent_") else agent_name
    if not agent_file.endswith(".md"):
        agent_file += ".md"

    try:
        system_prompt = load_directive(agent_file)
    except FileNotFoundError:
        print(f"Error: Agent '{agent_name}' not found.")
        print("Available agents:")
        for ag in list_agents():
            print(f" - {ag.replace('agent_', '').replace('.md', '')}")
        return

    print(f"\n{'='*40}")
    print(f"🕵️  AGENT: {agent_name}")
    print(f"{'='*40}")
    print(f"\n--- SYSTEM PROMPT (Loaded from {agent_file}) ---")
    print(system_prompt[:200] + "...\n(truncated for brevity)") 
    print(f"----------------------------------------------")
    
    print(f"\n--- USER INPUT ---")
    print(user_input)
    print(f"------------------")

    print(f"\n[Executing Agent Logic with LLM...]")
    # TODO: Replace this with actual LLM call using an API key from .env
    print(f"\n✅  Response from {agent_name}:")
    print(f"I have received your request: '{user_input}'.")
    print("Based on my directive, I would now proceed to generates the artifacts or code requested.")
    print(f"{'='*40}\n")

def main():
    parser = argparse.ArgumentParser(description="Agent Manager CLI")
    parser.add_argument("agent", nargs="?", help="Name of the agent to run (e.g., project_manager)")
    parser.add_argument("--input", "-i", help="Input prompt for the agent")
    parser.add_argument("--list", "-l", action="store_true", help="List available agents")

    args = parser.parse_args()

    if args.list:
        print("Available Agents:")
        for ag in list_agents():
            print(f" - {ag}")
        return

    if not args.agent:
        parser.print_help()
        return

    if not args.input:
        print("Error: --input is required to run an agent.")
        return

    run_agent(args.agent, args.input)

if __name__ == "__main__":
    main()
