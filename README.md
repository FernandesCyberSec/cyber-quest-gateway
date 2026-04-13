# CyberStart Student

[![CI](https://github.com/YOUR_USERNAME/cyberstart-student/actions/workflows/ci.yml/badge.svg)](https://github.com/YOUR_USERNAME/cyberstart-student/actions/workflows/ci.yml)
[![TypeScript](https://img.shields.io/badge/TypeScript-strict-blue.svg)](https://www.typescriptlang.org/)
[![License](https://img.shields.io/badge/license-MIT-green.svg)](LICENSE)

> Plataforma educativa de cibersegurança para estudantes. Legislação, SIEM, ferramentas, quizzes, flashcards e cursos gratuitos.

## 🚀 Quick Start

```bash
bun install
bun run dev
```

## 📖 Documentation

- [Architecture](./ARCHITECTURE.md)
- [Environment Variables](./.env.example)

## 🧪 Testing

```bash
bun run test        # Run unit tests
bun run lint        # Run linting
bunx tsc --noEmit   # Type checking
```

## 🔒 Security

- Content Security Policy (CSP) configured
- Input validation with Zod
- HTML sanitization for generated content
- Supabase RLS on all tables

## 📱 PWA

Installable as a Progressive Web App. See `/install` for instructions.

---

Designed with 💙 by jpg.fernandes@gmail.com
