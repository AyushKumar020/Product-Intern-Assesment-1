# Product Engineering Assessment — Approach

## Architecture Decisions

I treated all data as API-backed.

Created:

- mockData layer
- async service layer
- React Query cache layer
- screen/component separation

## Mutation Strategy

Optimistic:
- RSVP feedback

Pessimistic:
- Invite acceptance/rejection

## Edge Cases Handled

- Event full → waitlist
- Auto promotion
- Empty states
- Loading states
- Missing image fallback
- Duplicate RSVP prevention

## AI Usage

Used AI as a coding copilot for:
- architecture discussion
- component scaffolding
- edge-case validation

All implementation decisions reviewed and adapted manually.