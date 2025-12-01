# Contributing to URL Shortener

Thank you for considering contributing to URL Shortener! We welcome contributions from everyone.

## How to Contribute

### Reporting Bugs

If you find a bug, please open an issue with:
- Clear description of the bug
- Steps to reproduce
- Expected vs actual behavior
- Screenshots if applicable
- Your environment (OS, browser, Node version)

### Suggesting Features

Feature requests are welcome! Please open an issue with:
- Clear description of the feature
- Use case and benefits
- Any implementation ideas

### Pull Requests

1. **Fork the repository**
   ```bash
   git clone https://github.com/kareem-codes/url-shortener.git
   cd url-shortener
   ```

2. **Create a feature branch**
   ```bash
   git checkout -b feature/amazing-feature
   ```

3. **Make your changes**
   - Follow the existing code style
   - Write clear, descriptive commit messages
   - Add comments for complex logic
   - Update documentation if needed

4. **Test your changes**
   ```bash
   npm run dev
   npm run build
   npm run lint
   ```

5. **Commit your changes**
   ```bash
   git commit -m 'Add some amazing feature'
   ```

6. **Push to your fork**
   ```bash
   git push origin feature/amazing-feature
   ```

7. **Open a Pull Request**
   - Provide a clear title and description
   - Reference any related issues
   - Include screenshots for UI changes

## Development Guidelines

### Code Style

- Use TypeScript for all new code
- Follow existing naming conventions
- Use meaningful variable and function names
- Keep functions small and focused
- Write minimal, clear comments only when necessary

### Component Guidelines

- Use functional components with hooks
- Keep components focused and reusable
- Place shared components in `src/components/`
- Use shadcn/ui components when possible

### Database Changes

- Create migrations for schema changes:
  ```bash
  npx prisma migrate dev --name description_of_change
  ```
- Test migrations thoroughly
- Update seed data if applicable

### API Routes

- Follow RESTful conventions
- Add proper error handling
- Use Prisma for database queries
- Validate input data
- Add authentication where needed

### Commit Messages

Use clear, descriptive commit messages:
- `feat: add password protection for links`
- `fix: resolve click tracking bug`
- `docs: update README installation steps`
- `style: format dashboard components`
- `refactor: improve analytics performance`

## Questions?

Feel free to open an issue for any questions or concerns. We're here to help!

## Code of Conduct

- Be respectful and inclusive
- Welcome newcomers
- Accept constructive criticism
- Focus on what's best for the community

Thank you for contributing! 🎉
