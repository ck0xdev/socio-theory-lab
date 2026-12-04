# Security Policy

## Reporting a Vulnerability

If you discover a security issue in the Socio Theory Lab web application, please report it privately to:

- **Email**: sociotheorylab02@gmail.com

Please include steps to reproduce, the affected URL or component, and any relevant headers or browser details. We will review reports promptly and remediate verified issues cleanly.

## Security Architecture Notes

- This application serves statically prerendered regional pages (`/in`, `/us`, `/au`) with stateless root country routing (`/`) and no backend user authentication, database, or PII storage.
- HTTP security headers (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, `Cross-Origin-Opener-Policy`, `Strict-Transport-Security`, and `Content-Security-Policy`) are enforced at the Next.js configuration layer.
