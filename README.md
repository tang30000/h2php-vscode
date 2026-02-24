# H2PHP — VS Code Extension

> Snippets, commands, and developer tools for the [H2PHP](https://github.com/tang30000/h2php) lightweight PHP MVC framework.

## Features

### 🚀 45+ Code Snippets

Type `h2-` to trigger. Covers the entire H2PHP API:

| Prefix | Description |
|--------|-------------|
| **Controllers** | |
| `h2-controller` | Basic controller |
| `h2-controller-auth` | Controller with auth (before + skipBefore) |
| `h2-controller-mw` | Controller with middleware |
| `h2-api` | RESTful API controller (full CRUD) |
| **Database** | |
| `h2-db-all` | Fetch all rows |
| `h2-db-one` | Fetch single row |
| `h2-db-insert` | Insert record |
| `h2-db-update` | Update record |
| `h2-db-delete` | Delete record |
| `h2-db-count` | Count rows |
| `h2-db-transaction` | Transaction closure |
| `h2-db-soft` | Soft delete |
| `h2-db-timestamps` | Insert with auto timestamps |
| `h2-db-hasmany` | HasMany relation |
| `h2-db-belongsto` | BelongsTo relation |
| `h2-db-cache` | Query cache |
| `h2-db-raw` | Raw SQL query |
| **Templates** | |
| `h2-render` | Render template |
| `h2-render-layout` | Render with layout |
| `h2-set` | Set template variable |
| `h2-layout` | Full layout template (HTML) |
| `h2-partial` | Include partial (HTML) |
| `h2-foreach` | Foreach loop (HTML) |
| `h2-echo` | Safe echo with htmlspecialchars (HTML) |
| **Responses** | |
| `h2-success` | JSON success response |
| `h2-fail` | JSON fail response |
| `h2-redirect` | HTTP redirect |
| `h2-abort` | Abort with error |
| `h2-flash` | Flash message |
| **Forms & Security** | |
| `h2-validate` | Form validation |
| `h2-csrf` | CSRF field |
| `h2-csrf-verify` | CSRF verify |
| `h2-upload` | File upload |
| **Communication** | |
| `h2-mail` | Send email |
| `h2-mail-adv` | Advanced email with error handling |
| `h2-log` | Write log |
| `h2-queue` | Push job to queue |
| `h2-queue-delay` | Push delayed job |
| **Events** | |
| `h2-on` | Event listener |
| `h2-fire` | Fire event |
| **Middleware / Job / Task** | |
| `h2-middleware` | Middleware class |
| `h2-job` | Queue job class |
| `h2-task` | Scheduled task class |

### ⌨️ Commands (Ctrl+Shift+P)

| Command | Description |
|---------|-------------|
| `H2PHP: Create Controller` | Generate controller file |
| `H2PHP: Create View` | Generate view template |
| `H2PHP: Create Middleware` | Generate middleware class |
| `H2PHP: Create Job` | Generate queue job class |
| `H2PHP: Create Task` | Generate scheduled task class |
| `H2PHP: Run Migrations` | Execute pending migrations |
| `H2PHP: Rollback Migrations` | Rollback last batch |
| `H2PHP: Start Queue Worker` | Start queue processing |
| `H2PHP: Run Tests` | Run PHPUnit tests |
| `H2PHP: Run Scheduler` | Execute due scheduled tasks |
| `H2PHP: Open Controller for Route` | Navigate to controller by URL path |

### 🗺️ Route Navigation

Press **Ctrl+Shift+R** to quickly navigate to any controller by entering its URL path (e.g., `/user/login/submit`).

### 📊 Status Bar

When editing a controller file, the status bar shows the corresponding route path (e.g., `🌐 /user/login`).

## Installation

### From VSIX (local)

```bash
# Build the extension
cd h2php-vscode
npx -y @vscode/vsce package

# Install
code --install-extension h2php-1.0.0.vsix
```

### From Marketplace

Search for **H2PHP** in the VS Code Extensions marketplace.

## Requirements

- VS Code 1.60+
- An [H2PHP](https://github.com/tang30000/h2php) project in your workspace

## License

MIT
