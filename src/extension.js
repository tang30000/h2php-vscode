const vscode = require('vscode');
const path = require('path');
const fs = require('fs');

function activate(context) {
    // Find the workspace root (where index.php and h2 CLI exist)
    const workspaceRoot = vscode.workspace.workspaceFolders?.[0]?.uri?.fsPath;
    if (!workspaceRoot) return;

    const h2Cli = path.join(workspaceRoot, 'h2');

    // ── Helper: Run h2 CLI command ─────────────────────────────
    function runH2(args, title) {
        const terminal = vscode.window.createTerminal(title || 'H2PHP');
        terminal.show();
        terminal.sendText(`php "${h2Cli}" ${args}`);
    }

    // ── Helper: Prompt and run make command ────────────────────
    async function makeCommand(type, prompt, h2Arg) {
        const name = await vscode.window.showInputBox({
            prompt: prompt,
            placeHolder: type === 'controller' ? 'module/feature' : 'ClassName',
        });
        if (!name) return;

        if (h2Arg === 'make:view') {
            // make:view needs both path and method
            const parts = name.split('/');
            if (parts.length < 2) {
                vscode.window.showErrorMessage('View path format: module/feature (e.g., user/profile)');
                return;
            }
            const method = await vscode.window.showInputBox({
                prompt: 'Method name (template name)',
                value: 'index',
            });
            if (!method) return;
            runH2(`${h2Arg} ${name} ${method}`, `Create View`);
        } else {
            runH2(`${h2Arg} ${name}`, `Create ${type}`);
        }
    }

    // ── Commands ───────────────────────────────────────────────

    context.subscriptions.push(
        vscode.commands.registerCommand('h2php.createController', () =>
            makeCommand('Controller', 'Controller path (e.g., user/profile)', 'make:controller')
        ),
        vscode.commands.registerCommand('h2php.createView', () =>
            makeCommand('View', 'View path (e.g., user/profile)', 'make:view')
        ),
        vscode.commands.registerCommand('h2php.createMiddleware', async () => {
            const name = await vscode.window.showInputBox({
                prompt: 'Middleware class name',
                placeHolder: 'AuthCheck',
            });
            if (!name) return;

            const filePath = path.join(workspaceRoot, 'app', 'middleware', `${name}.php`);
            const dir = path.dirname(filePath);
            if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });

            const content = `<?php\nclass ${name}\n{\n    public function handle(callable $next): void\n    {\n        // Before logic\n\n        $next();\n\n        // After logic\n    }\n}\n`;

            fs.writeFileSync(filePath, content);
            const doc = await vscode.workspace.openTextDocument(filePath);
            await vscode.window.showTextDocument(doc);
            vscode.window.showInformationMessage(`Middleware ${name} created!`);
        }),
        vscode.commands.registerCommand('h2php.createJob', () =>
            makeCommand('Job', 'Job class name (e.g., SendWelcomeEmail)', 'make:job')
        ),
        vscode.commands.registerCommand('h2php.createTask', () =>
            makeCommand('Task', 'Task class name (e.g., CleanExpiredTokens)', 'make:task')
        ),
        vscode.commands.registerCommand('h2php.migrate', () =>
            runH2('migrate', 'H2PHP Migrate')
        ),
        vscode.commands.registerCommand('h2php.migrateRollback', () =>
            runH2('migrate:rollback', 'H2PHP Rollback')
        ),
        vscode.commands.registerCommand('h2php.queueWork', () =>
            runH2('queue:work', 'H2PHP Queue Worker')
        ),
        vscode.commands.registerCommand('h2php.runTests', () =>
            runH2('test', 'H2PHP Tests')
        ),
        vscode.commands.registerCommand('h2php.scheduleRun', () =>
            runH2('schedule:run', 'H2PHP Scheduler')
        ),
        // Route navigation: open controller for a URL path
        vscode.commands.registerCommand('h2php.openRoute', async () => {
            const route = await vscode.window.showInputBox({
                prompt: 'Enter route path',
                placeHolder: '/user/login/submit',
            });
            if (!route) return;

            const parts = route.replace(/^\//, '').split('/');
            const a = parts[0] || 'home';
            const b = parts[1] || 'index';
            const c = parts[2] || 'index';

            const controllerPath = path.join(workspaceRoot, 'app', a, `${b}.php`);
            if (!fs.existsSync(controllerPath)) {
                vscode.window.showWarningMessage(`Controller not found: app/${a}/${b}.php`);
                return;
            }

            const doc = await vscode.workspace.openTextDocument(controllerPath);
            const editor = await vscode.window.showTextDocument(doc);

            // Try to find the method in the file
            const text = doc.getText();
            const methodRegex = new RegExp(`function\\s+${c}\\s*\\(`);
            const match = text.match(methodRegex);
            if (match) {
                const pos = doc.positionAt(match.index);
                editor.selection = new vscode.Selection(pos, pos);
                editor.revealRange(new vscode.Range(pos, pos), vscode.TextEditorRevealType.InCenter);
            }
        })
    );

    // ── Status Bar: Show current route info ────────────────────
    const statusBar = vscode.window.createStatusBarItem(vscode.StatusBarAlignment.Right, 100);
    statusBar.command = 'h2php.openRoute';
    statusBar.tooltip = 'Click to navigate to a route';
    context.subscriptions.push(statusBar);

    function updateStatusBar(editor) {
        if (!editor) { statusBar.hide(); return; }

        const filePath = editor.document.uri.fsPath;
        const appDir = path.join(workspaceRoot, 'app');

        if (filePath.startsWith(appDir) && filePath.endsWith('.php')) {
            const relative = path.relative(appDir, filePath).replace(/\\/g, '/').replace(/\.php$/, '');
            statusBar.text = `$(globe) /${relative}`;
            statusBar.show();
        } else {
            statusBar.hide();
        }
    }

    vscode.window.onDidChangeActiveTextEditor(updateStatusBar, null, context.subscriptions);
    updateStatusBar(vscode.window.activeTextEditor);

    // Activation message
    console.log('H2PHP extension activated');
}

function deactivate() {}

module.exports = { activate, deactivate };
