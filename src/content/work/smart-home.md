---
title: Smart Home App
tagline: Smart device control & automation app
tags: Mobile · Smart Home · IoT
order: 2
featured: true
cover: /img/smart-home.png
description: A smart-home app designed from scratch to make connecting, controlling and automating devices simple, backed by a 63-person survey and Maze usability testing.
type: Mobile app
role: UX/UI Designer
timeline: 1.5 months
stack: Figma, Maze
problem: Setting up and managing smart devices is confusing, and people juggle several brand-specific apps that don't work together.
outcome: One app for all devices with a guided setup, a visual scene builder and clear system feedback, validated in a Maze test with 54 people.
keyNumber: 83.3%
keyNumberLabel: Task success in usability testing (54 respondents)
---

## Overview

Smart-home technology is becoming common, yet setting up and managing devices is still overly complicated. People struggle with confusing onboarding, inconsistent automation tools and jumping between brand-specific apps. I designed this smart-home app from the ground up to make connecting, controlling and automating devices smoother and more unified.

## Goals

**User goals**

- Connect new devices quickly and with minimal effort
- Control every smart-home product from one interface
- Create simple, reliable automations without technical knowledge
- Feel confident and in control of their home

**Project goals**

- Build a fully original smart-home platform from scratch
- Set a clear, intuitive design foundation
- Create a beginner-friendly device onboarding flow
- Design an easy, flexible and visual automation system
- Develop a cohesive brand identity and visual language

## Research

I ran a survey with 63 participants to understand how people use smart-home apps, what frustrates them and why some people still avoid the technology. Two issues came up consistently, whatever people's level of experience: **complicated setup and configuration**, and **fragmentation across multiple apps**.

<div class="stats">
  <div><b>62%</b>say setting up new devices is the hardest part</div>
  <div><b>48%</b>use three or more apps for their devices</div>
  <div><b>57%</b>want setup to be easier</div>
  <div><b>41%</b>want to control everything in one place</div>
</div>

People also mentioned compatibility issues, slow performance, glitches and unstable automations. Among non-users, the main reasons were lack of perceived need, worry about complexity, having no smart devices, and security and privacy concerns.

## Competitive analysis

I compared Google Home, Samsung SmartThings, Kasa Smart, IFTTT, Mi Home and Wink. Most reliably cover remote, lighting, temperature and voice control, and many offer basic scheduling and integrations. The gaps: few support every device type (blinds, appliances, security), energy and air-quality monitoring is often missing, and users report complex setup, inconsistent automation and fragmented control. That left a clear opportunity for one app that combines complete functionality with ease of use.

## Jobs to be done

1. **Set up and integrate any device quickly and reliably**, regardless of brand.
2. **Control my home effortlessly**, with essential controls instantly reachable or handled by voice.
3. **Build automations without confusion**, through a clear, guided flow.
4. **Feel secure** when sharing personal and household data.
5. **Trust the system to stay stable**, even when an update fails or the internet is down.

<details>
<summary>Customer journey map and Kano model</summary>

I mapped the journey from discovery to long-term use. The key friction points were device onboarding, third-party integration, unclear feedback and offline limits. The main motivators were convenience, time savings, safety and unified control. Design opportunities: simplify setup, unify device management, give transparent system feedback, support offline use and guide onboarding clearly.

I then used the Kano model to sort features into must-haves (expected, frustrating if missing), performance features (more is better) and delighters (unexpected, a competitive edge). This kept the first version focused on reliability while leaving room for delight.

</details>

## Information architecture and flows

I structured the app around the Home section and designed user flows for the three core actions: adding a device, creating a routine and onboarding. The flows set out the essential steps and removed friction so tasks can be finished quickly and confidently.

## Usability testing

I built interactive prototypes and tested them in Maze on five core tasks drawn from the research: add a new device, favourite a device, change device settings, change password, and submit feedback.

<div class="stats">
  <div><b>54</b>respondents</div>
  <div><b>83.3%</b>success rate</div>
  <div><b>34.8s</b>average duration</div>
  <div><b>10.5%</b>misclick rate</div>
</div>

Looking at success, time and misclicks showed where people hesitated or took unexpected paths. I used the findings to make device management, account settings and feedback clearer.

## Design direction

- **Simple by default:** everyday actions are quick to reach.
- **One place for everything:** devices and controls live together, no app switching.
- **Clear feedback:** the system always says what it's doing, especially during setup and automation.

The visual system uses a 2-column grid (393 px frame, 16 px margins and gutters), the Prompt typeface for its clean, slightly technical feel, and a dark neutral palette with a fresh teal accent for actions and active states. A design system of inputs, buttons, icons and components keeps the product consistent.

## UI solutions

**Adding a device.** Three ways to find a device (automatic, manual and QR code) plus a troubleshooting flow for connection problems.

**Profile.** Profile, notifications, support and app preferences sit in one easy-to-reach area.

**Scenes.** People found automation setup confusing, so scene creation is a guided, step-by-step flow: suggested scenes as ready-made templates, a clear menu of triggers, actions that read like simple logic ("when this, do that"), and fully custom scenes for people who want control.
