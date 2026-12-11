# Multi-Bot Real Estate Management System

Multi-Bot system for managing a 23-unit apartment building in Frankfurt.

I built a complete multi-agent workflow using Grok Bot to run the day-to-day operations of an apartment house:

- **Immobilien-Chef** (Chief of Staff): coordinates all other bots, prioritizes tasks, and gives daily overviews
- **Vermietungs-Bot**: creates listings, handles inquiries, schedules viewings, tracks vacancies
- **Wartungs-Bot**: processes maintenance requests, creates work orders, tracks status, and does follow-ups
- **Finanz-Bot**: tracks rent income, expenses, cash flow, and generates reports
- **Verbesserungs-Bot**: analyzes photos and descriptions and proposes renovations to increase rentability
- **Strategie-Bot**: optimizes processes (e.g. dunning, payment discipline) and suggests improvements

The bots work together: the Chief distributes tasks, specialists execute, and results flow back. Nothing is sent or paid without approval.

This is a real production system running a small real-estate operation. I'm applying for Grok for Builders to get higher usage limits and early access so I can expand and refine the multi-agent setup further.

Related GitHub: https://github.com/immofrankfurtmain-7
