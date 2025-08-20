"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.activate = activate;
exports.deactivate = deactivate;
const path = require("path");
const vscode_1 = require("vscode");
const node_1 = require("vscode-languageclient/node");
let client;
function activate(context) {
    // Path to your Python LSP server
    const serverModule = path.join(context.extensionPath, 'server', 'main.py');
    // Server options - runs the Python script
    const serverOptions = {
        command: 'python',
        args: [serverModule],
        options: {
            cwd: vscode_1.workspace.rootPath
        }
    };
    // Client options
    const clientOptions = {
        documentSelector: [{ scheme: 'file', language: 'recsand' }],
        synchronize: {
            fileEvents: vscode_1.workspace.createFileSystemWatcher('**/.clientrc')
        }
    };
    // Create and start the language client
    client = new node_1.LanguageClient('myCustomLanguageServer', 'My Custom Language Server', serverOptions, clientOptions);
    client.start();
}
function deactivate() {
    if (!client) {
        return undefined;
    }
    return client.stop();
}
//# sourceMappingURL=extension.js.map