# @even/shared

Shared constants and configuration for Even mobile app and website.

This package is the **SINGLE SOURCE OF TRUTH** for:
- Brand colors and gradients
- Supabase configuration documentation
- Database schema definitions
- Other shared constants

## Usage

### In Mobile App (Evensharedmoneyapp)

Import from the shared folder using relative paths:

```typescript
import { colors, BRAND_COLOR_TEAL, gradients } from '../shared/src/branding';
import { Profile } from '../shared/src/schema';
```

### In Website (EvenWebsite)

Import from the shared folder using relative paths:

```typescript
import { colors, BRAND_COLOR_TEAL, gradients } from '../shared/src/branding';
import { Profile } from '../shared/src/schema';
```

## Structure

- `src/branding.ts` - Brand colors, gradients, and styling constants
- `src/supabase.ts` - Supabase configuration documentation and helpers
- `src/schema.ts` - Database schema definitions and TypeScript interfaces
- `src/index.ts` - Main export file

## Development

To build TypeScript definitions:

```bash
cd shared
npm install
npm run build
```

Note: Currently using relative imports. For production, consider:
- Setting up TypeScript path mappings
- Publishing as a private npm package
- Using a monorepo tool like Lerna or Nx
