# Coffee Passport Project Rules

This document outlines the guidelines and best practices for contributing to the Coffee Passport project in the Cursor environment.

---

## General Guidelines

- **Respect**: Maintain respectful and constructive communication during collaboration.
- **Commit Often**: Make frequent commits with clear, descriptive messages.
- **Branching**: Use feature branches named descriptively (e.g., `feature/add-coffee-log`).
- **Code Reviews**: Request peer reviews for all pull requests before merging.
- **Documentation**: Update documentation for new features or changes.
- **Issue Tracking**: Link commits and pull requests to relevant issues or tasks.

---

## Coding Standards

### Language & Frameworks

- Frontend: React Native with TypeScript (Expo)
- Backend: Node.js with Express and TypeScript
- Database: PostgreSQL with Prisma ORM
- Styling: Use StyleSheet in React Native or NativeWind (Tailwind for RN)

### Naming Conventions

- Use **camelCase** for variables and functions.
- Use **PascalCase** for React components and types.
- File names should be **descriptive** and use lowercase with hyphens, e.g. `add-coffee-log.tsx`.

### Formatting

- Use [Prettier](https://prettier.io/) for consistent code formatting.
- Run formatting before every commit.
- Use ESLint to enforce code quality.

---

## Commit Messages

- Follow the format: `<type>(<scope>): <subject>`
  
  Examples:
  - `feat(auth): add Google OAuth login`
  - `fix(ranking): correct Elo calculation overflow`
  - `docs(readme): update setup instructions`

- Use meaningful messages that explain the why, not just the what.

---

## Pull Requests

- Each PR should have a clear description of the problem and solution.
- Link the PR to the relevant issue/task.
- Ensure all tests pass before requesting review.
- Keep PRs focused and small when possible to ease reviews.

---

## Testing

- Write unit tests for critical logic (e.g., coffee log creation, recommendation logic).
- Manual testing instructions should be included in the PR for UI changes.
- Use testing libraries compatible with React Native (e.g., Jest, React Native Testing Library).
- Backend: use Jest + Supertest for API route testing.

---

## Collaboration

- Use Cursor's live collaboration features to pair program for complex features.
- Avoid working on conflicting parts simultaneously.
- Use comments for explanations or clarifications in code.

---

## Deployment & Environment

- Development environment variables should be declared in `.env.example`.
- Never commit secrets or private API keys.
- Follow the structured branching strategy for deployments:
  - `main` = production-ready
  - `develop` = integrated features for staging/testing

---

## Issue Management

- Report bugs and feature requests via the GitHub Issues board.
- Provide detailed reproduction steps for bugs.
- Tag issues with labels for priority and type.

---

## Security Practices

- Validate and sanitize all inputs on backend services.
- Do not log sensitive information.
- Use HTTPS for all network communication.
- Regularly update dependencies.

---

## Code Ownership

- Frontend and backend components should have designated maintainers.
- Respect area ownership during reviews.

---

## Resources

- [React Native Docs](https://reactnative.dev/docs/getting-started)
- [Expo Docs](https://docs.expo.dev/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Express.js Guide](https://expressjs.com/en/guide/routing.html)
- [Prisma Docs](https://www.prisma.io/docs)
- [Cursor Collaboration Guide](https://www.cursor.so/docs)

---

By following these rules, we ensure a productive, clean, and scalable development experience for the Coffee Passport project. Thank you for contributing!
