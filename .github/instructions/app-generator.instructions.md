---
applyTo: '**/*.ts, **/*.html, **/*.css, **/*.scss'
---
Provide project context and coding guidelines that AI should follow when generating code, answering questions, or reviewing changes.

1. **Project Structure**: The project follows a modular structure with separate folders for components, services, and styles. AI should respect this structure when generating or modifying code.

2. **Coding Standards**: Follow the established coding standards for each file type:
   - **TypeScript**: Adhere to the latest TypeScript guidelines, including type annotations and interfaces.
   - **HTML**: Use semantic HTML5 elements and follow accessibility best practices.
   - **CSS/SCSS**: Follow BEM (Block Element Modifier) naming conventions and keep styles modular.

3. **Testing**: Ensure that all new code is covered by unit tests. Use the existing testing framework and follow the established testing patterns.

4. **Documentation**: Update documentation to reflect any changes in functionality or structure. Use JSDoc comments for TypeScript code and include usage examples where applicable.

5. **Performance**: Consider performance implications when generating code. Avoid unnecessary re-renders in React components and optimize for minimal bundle size.

6. **Security**: Follow security best practices, including input validation and sanitization. Be aware of common vulnerabilities such as XSS and SQL injection.

7. **Collaboration**: Communicate with team members about significant changes or new features. Use pull requests for code reviews and discussions.

By following these guidelines, AI can help maintain a high-quality codebase that is easy to understand and modify.