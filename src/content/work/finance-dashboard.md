---
title: Finance Dashboard
tagline: Personal banking and expense tracking
tags: Dashboard · Finance · Data viz
order: 9
description: A personal banking dashboard built from 5.5 years of real, anonymised bank data, with every card designed around one question.
type: Dashboard, data viz
role: UX/UI Designer
timeline: Workshop project
stack: Figma, Claude
problem: Did more money come in than went out, and where did it go? The account owner needs to see that at a glance, not do accounting.
outcome: A dashboard where each card answers part of that question, with every design decision traced back to a finding in the data.
keyNumber: "68"
keyNumberLabel: months of real transactions analysed
---

## Overview

A personal banking dashboard that answers one question: did more money come in than went out, and where did it go? I built it from 5.5 years of real, anonymised Czech bank data (the Berka PKDD'99 dataset, account 3050, May 1993 to December 1998) and designed every card around that answer.

The process ran from data to question, analysis, structure, visualization, prototype and finally this case.

## Who it is for

**User.** A private client with one current account and a Classic card, shared with one more person. They check the account to see whether they're on track.

**Task.** Understand the month at a glance: the balance, whether the month ended in plus or minus, what took the money, and which payments leave automatically.

## Preparing the data

- Converted every amount from Czech koruna to US dollars at 29.29 CZK per USD, so the numbers read naturally.
- Grouped transactions by month and by the bank's own payment codes: household payment, insurance, loan, statement fee, interest.
- Split withdrawals by type: 182 cash withdrawals and 22 card withdrawals.
- Kept only facts that are in the file. The dataset has no merchants or descriptions, so the dashboard doesn't invent spending categories.

## What the data showed, and what I designed because of it

I ran the analysis together with Claude: asking a question, checking the numbers in code, and using each answer to shape the next question.

| Finding | Design decision |
| --- | --- |
| **$1,909 kept in 5.5 years.** $104,731 came in and $102,823 went out; 29 of 68 months ended in minus. | The real question is the monthly result, so a "money in − money out = kept" line sits under the chart. |
| **$1,415 arrives on the 8th every month,** 1.5× larger in June and December. | Balance peaks are explained by the calendar; the chart tooltip shows money in, regular payments and withdrawals per month. |
| **Withdrawals are 77% of money out,** almost all cash. | Money out is one bar split into a few categories, with a short list underneath. |
| **Regular payments are $338 a month,** 98% of it one household payment. | A chart of one 98% bar says nothing, so regular payments became a short schedule ordered by payment day. |
| **One $2,830 loan (Sep 1994 – Aug 1995)** explains the worst year, −$701. | In the all-time view the loan months are hatched on the balance chart, and the loan appears as its own category only when it's active. |
