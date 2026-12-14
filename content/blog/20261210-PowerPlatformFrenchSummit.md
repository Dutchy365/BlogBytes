---
author: ""
title: "AI as co-builder for Power Automate"
date: 2026-12-10
description: "AI proposes, you decide"
tags:
  - Power Platform
  - Power Automate
  - AI
thumbnail: /images/20261210PowerPlatformFrenchSummit/00FrenchSummit.png
preview: /00FrenchSummit.png
images: 
- /00FrenchSummit.png
---
**Who in the room has ever built a flow? And who has built a flow they no longer dare to touch?**

At the Power Platform French Summit, Ruben and I asked exactly that. Almost every hand went up for the first question. Quite a few stayed up for the second. Ours included.

## The flow nobody dares to touch

The first version of a flow is quick. Drag some actions into the designer and by the end of the afternoon it runs. A year later you need to change something. There's no documentation, nobody remembers why it was built this way, and you have to figure it all out again.

That's the least fun part of our job. And it's exactly where AI can help.

## Maintenance is most of the work

A solution goes from design and build, through testing and troubleshooting, to maintenance and evolution. Research has shown for decades that **60 to 80% of the time spent on a solution goes into maintenance**. And that maintenance comes in different flavours:

- **Perfective**: improvements based on user feedback: faster, better.
- **Corrective**: fixing bugs.
- **Adaptive**: keeping up with a changing environment.
- **Preventive**: getting the solution ready for the future.

During build and test we usually work carefully. Once a solution is in production and an update is needed *now*, the pressure is on. That's when you want a co-builder.

## The Jagged Frontier

Ethan Mollick describes the boundary of what AI does well as a *Jagged Technological Frontier*. Some tasks AI does better than we do, others it doesn't, and you can't always tell in advance where that invisible line runs.

He also describes two ways of working with AI:


| Way of working | How it works                                                                              |
| ---------------- | ------------------------------------------------------------------------------------------- |
| **Centaur**    | You decide what needs to happen, then hand the work to AI. The human divides the work.    |
| **Cyborg**     | You work with AI continuously, inside the process itself. Human and AI share the process. |

Either way, one thing doesn't change:

**AI proposes. The human decides, is accountable and remains the architect.**

## Three ways to build flows with AI

We prepared four techniques. By the time of the session, one of them was already out of support. A nice illustration of how fast this landscape moves, and why you need to keep track of what's becoming obsolete. That left three:


| Technique                       | How it works                                                                                                         | Our verdict                                                            |
| --------------------------------- | ---------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------ |
| **AI assistant (chat)**         | Ask for an expression or a fix, paste it into your flow and hope it works. You're still the builder.                 | Handy, especially for complex expressions you don't write from memory. |
| **Browser extension**           | AI takes over your browser and clicks the flow together in the designer.                                             | Accessible for citizen developers, but not recommended.                |
| **Agentic AI with CLI and MCP** | AI exports and unpacks the solution, changes the flow, then packs and imports it again. On its own, via MCP servers. | Steeper learning curve, but a huge time saver once you master it.      |

## Demo 1: Let the browser extension build it 🖱️

The Claude browser extension was asked to build a simple flow: a trigger on a file in a SharePoint document library, with an action when the status changes. The prompt explicitly asked for environment variables for the SharePoint URL and library instead of hardcoded values. That's how you steer towards a mature setup as the architect.

After sending the prompt, the extension navigated and clicked its way through the designer. Because it wasn't in "YOLO mode", a few things needed confirmation along the way. The whole run took about 30 minutes. It looked like things were going wrong a few times, but when tested, the flow worked.

So why don't we recommend it?

- **Wrong environment** – the extension can navigate to another environment and change things you never wanted changed.
- **Inconsistent data types** – across attempts, it sometimes created the environment variable with the SharePoint data type, and sometimes as a plain string.
- **Wrong publisher** – without guidance, it created a new publisher instead of using the right prefix.
- **Simple example** – it worked because it's a standard connector with plenty of documentation.

**It works. But you don't want to be the one explaining why production changed.**


![demo 1](/images/20261210PowerPlatformFrenchSummit/demo1.gif)


## Demo 2: Agentic AI with MCP 🤖

What happens when AI has access to your Power Platform environment? It it can analyse, extend and improve an existing solution. In one go, without errors. That's where it really shines: mature setups with parent-child flows, error handling and performance improvements.

### The setup

- **Claude Code** as a plugin in Visual Studio Code (Claude Desktop or GitHub Copilot work too).
- The **Power Automate plugin**, with the Flow Agent and the Microsoft Learn MCP server.
- Signing in via the **Power Platform CLI (PAC)**. The plugin uses your own credentials and creates scripts for import and export.
- Building adaptive cards? Use the **Adaptive Cards MCP server**. The JSON behind them is complex.

### The scenario

An employee requests a purchase in an external system, say a laptop, and a manager needs to approve it:

1. A flow sends a card in an email (Outlook actionable message).
2. The manager approves or rejects in the card. No comment? The flow asks for one.
3. The card refreshes and the requester is notified.

Actionable messages were chosen over the standard Approvals connector because they give more freedom in designing the card. The catch: you need to register a card provider and check that cards are actually delivered.

### Step 1: Explain what's already there

The solutions were exported and unpacked in VS Code, and the AI was asked to describe the current situation. It analysed the solution in Power Platform and came back with a description and diagrams for the documentation:

- an overview of the three solutions, their references, unmanaged flows and how they connect;
- the business workflow, which was correct without any corrections;
- a technical overview of how all flows call each other.

**The documentation nobody wrote, written in minutes.**

### Step 2: Mandatory comment above €500

The extension: for purchases above €500, the approver must add a comment. First the AI proposed a design, which was reviewed by a human, and only then did it build and import. In VS Code, the code changes could be checked and committed to Git.

It worked the first time. Approve without a comment, and you're told the comment is required. With a comment, the request gets approved. The AI used the right publisher and put the threshold in a new environment variable. The biggest time saver was understanding the existing logic and expressions.

### Step 3: Error handling from scratch

Sending the approval back to the external system occasionally failed, and nobody noticed. The AI was asked for an error handler. It built:

- a **try-catch** construction around sending the message back;
- a new **child flow** that composes a message on failure, retrieves the URL of the failed run and posts it to Teams;
- a **button in Teams** that opens the failed flow run directly for investigation.

Again: working in one go. And it checked best practices along the way. For the demo there was a password in a request body, and the AI advised moving it to a secrets vault.

## Lessons learned

Choose the technique that fits the task, and stay the architect.

1. **Know where AI is strong.** Expressions, logic, parallel branches, parent-child structures and error handling. Without AI, we wouldn't have achieved these performance improvements.
2. **Know where you're still needed.** Licensing, governance and manual steps like registering the actionable message provider. You often only find that boundary along the way.
3. **Understand what AI built.** One generated flow contained expressions so long we couldn't explain them. It worked, but we decided to test the risky parts specifically.
4. **Steer towards the right tools.** Without guidance, AI guesses which tools to use, and the result gets vague.
5. **Watch your tokens.** AI usage costs money. Keep an eye on what goes through.
6. **Match the tool to the builder.** Assistants and browser extensions are what citizen developers will meet first; agentic AI is mostly for more technical makers.

For every flow AI builds for you, ask yourself:

**Can I describe what happens? Can I predict the output for a given input? And can I explain why?**

A flow is deterministic. You need to be able to trust it.

## Decision matrix: ease of use vs. control

Each technique trades ease of use for control:

| | AI assistant | AI browser extension | Agentic AI |
|---|---|---|---|
| **Knowledge needed** | 🟠 **Medium:** read JSON and expressions | 🟢 **Low:** describe the outcome | 🔴 **High:** CLI, solutions, Git |
| **Speed** | 🟢 **Fast** for one action | 🔴 **Slow:** the agent clicks step by step | 🟢 **Fast** for bulk, slow to set up |
| **Reliability** | 🟢 **High:** small pieces you review | 🟠 **Medium:** misses settings in the UI | 🟢 **High** with MCP, medium without |
| **Scope of a change** | 🔴 **One action** or expression | 🟠 **One flow**, end to end | 🟢 **Many flows**, the whole solution |
| **Review** | 🟢 **Easy:** you see what you paste | 🔴 **Hard:** watch every step | 🟢 **Easy:** every change is a Git diff |
| **Setup** | 🟢 **None:** any AI chat | 🟢 **Small:** install the extension | 🔴 **Large:** CLI, coding tool, MCP |
| **Risk** | 🟢 **Low:** you paste it yourself | 🔴 **High:** acts with your permissions | 🟠 **Medium:** work in dev, review first |

## Stay the architect

AI can speed up building, maintaining and documenting Power Automate flows enormously. Even for that flow nobody dares to touch anymore.

But the responsibility doesn't move. **Let AI build. You decide, you test, and you stay the architect.** 🏗️

### Resources

* Lientz, B. P. & Swanson, E. B. (1980). Software Maintenance Management. Addison-Wesley.
* Dell'Acqua, F. et al. (2023). Navigating the Jagged Technological Frontier. Harvard Business School Working Paper 24-013.
* Mollick, E. (2023, September 16). Centaurs and cyborgs on the jagged frontier. One Useful Thing. https://www.oneusefulthing.org/p/centaurs-and-cyborgs-on-the-jagged
* Do humans still need to read AI-generated code? (n.d.). https://vld-bc.com/blog/do-humans-still-need-to-read-ai-generated-code
* Sarahcritchley. (n.d.). Develop Copilot Studio Agents with the CLI (Preview). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-365/copilot-managed-runtime/developer/agents/cli/?view=o365-worldwide
* <a href="/images/20261210PowerPlatformFrenchSummit/Beyond-the-Canvas_PPFS2026.pdf" download>Download the slides (PDF)</a>
