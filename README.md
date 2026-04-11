# Slugify API

A production-quality REST API built with NestJS that converts text into URL-friendly slugs.

## Features
- **Lowercase Conversion**: All text is converted to lowercase.
- **Special Character Handling**: Transliterates unicode characters (e.g., `Café` → `cafe`).
- **Separator Management**: Replaces spaces and underscores with hyphens (or a custom separator).
- **Clean Slugs**: Collapses repeated hyphens and trims leading/trailing hyphens.
- **Custom Separator**: Support for custom separators via the API.
- **Fully Tested**: Comprehensive unit tests for logic and endpoints.

## API Usage

### Slugify Text
**Endpoint:** `POST /slugify`

**Request Body:**
```json
{
  "text": "Hello World!",
  "separator": "-" 
}
```
*`separator` is optional and defaults to `-`.*

**Response:**
```json
{
  "slug": "hello-world"
}
```

## Development

### Prerequisites
- Node.js (v18+)
- pnpm (recommended)

### Installation
```bash
pnpm install
```

### Running the App
```bash
# development
pnpm run start

# watch mode
pnpm run start:dev

# production mode
pnpm run start:prod
```

### Running Tests
```bash
pnpm test
```

## License
MIT
