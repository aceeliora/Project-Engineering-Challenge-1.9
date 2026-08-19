# Vibe vs. Pair Challenge

This challenge involves building the same Task Manager application twice to compare two distinct AI-assisted development workflows: **Vibe Coding** (using generative UI/app tools) and **AI Pair Programming** (using editor-integrated assistants). By the end, you'll have a clear understanding of the strengths and weaknesses of each approach.

## The App You Are Building

You will be building a standalone Task Manager. You must strictly follow the requirements outlined in the [app-spec.md](./app-spec.md) file for both versions. Both versions implement the same core requirements:

- Add a task with a title
- Mark a task as complete
- Filter tasks by All, Active, and Completed
- Provide a clean and usable interface

## Your Folders

- `/vibe-version`: Version built using **Google AI Studio Build**.
- `/pair-version`: Version built using **GitHub Copilot**.

## Live Deployments

- Vibe version: https://aceeliora.github.io/Project-Engineering/vibe/
- Pair version: https://aceeliora.github.io/Project-Engineering/pair/

Both versions are deployed from the `gh-pages` branch using separate `/vibe/` and `/pair/` paths.

## Comparison Table

| Dimension | Vibe Version | Pair Version | Verdict |
| :--- | :--- | :--- | :--- |
| **Speed** | Generated a complete React application from a single prompt and produced a working build. | Required interactive implementation and debugging while building the application. | **Vibe** for faster initial generation |
| **Control** | The application structure and generated code were largely produced automatically. | Code was developed interactively, allowing targeted changes and direct control over implementation. | **Pair** |
| **Code Quality** | Produced a larger generated React/TypeScript project with many dependencies and modules. | Produced a smaller React application with a simpler implementation for the required features. | **Pair** for this specific task |
| **Explainability** | The generated project required more effort to understand because more code and structure were created automatically. | The implementation was developed interactively, making the code easier to follow and explain. | **Pair** |
| **Editability** | Changes can be made, but understanding the generated project structure is more important before editing. | Individual files and specific pieces of functionality can be changed directly. | **Pair** |

## Evidence From My Build

### Vibe Version

- Built using Google AI Studio Build.
- Generated a React/TypeScript application.
- Production build completed successfully with **1673 modules transformed**.
- Vibe tests passed during development.
- The generated project contains a larger application structure and more dependencies.

### Pair Version

- Built interactively using GitHub Copilot.
- Implemented the Task Manager functionality directly in React.
- Production build completed successfully with **26 modules transformed**.
- An initial `React is not defined` issue occurred during development and was fixed.
- The implementation was developed and debugged interactively.

Exact development times and suggestion counts were not recorded, so they are not included as numerical comparisons.

## When I Would Use Each Tool

### Vibe Coding

I would use a vibe coding tool when I need to quickly create a working prototype or explore an idea. It was useful for generating a complete application structure quickly from a single prompt.

### AI Pair Programming

I would use AI pair programming when I need more control over the implementation, want to understand the code better, or need to make targeted changes and debug specific problems. For this Task Manager, the pair-programming approach gave me more direct control over the code.

## Tools Used

- **Vibe tool used:** Google AI Studio Build
- **Pair tool used:** GitHub Copilot

## How to Submit

1. **PR Link:** https://github.com/aceeliora/Project-Engineering/pull/1
2. **Video Link:** https://drive.google.com/file/d/1Bx63YWvVhdnzTYAQuVil2zo4zCLMrFA-/view?usp=sharing
