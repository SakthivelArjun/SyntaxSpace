export const generateSrcDoc = (html: string, css: string, js: string, externalLibs: string[] = []) => {
  const libs = externalLibs
    .map((lib) => {
      if (lib.endsWith('.css')) return `<link rel="stylesheet" href="${lib}">`;
      if (lib.endsWith('.js')) return `<script src="${lib}"></script>`;
      return '';
    })
    .join('\n');

  return `
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      ${libs}
      <style>
        ${css}
      </style>
    </head>
    <body>
      ${html}
      <script>
        const originalLog = console.log;
        const originalError = console.error;
        const originalWarn = console.warn;

        const formatMessage = (msg) => {
          if (typeof msg === 'object') return JSON.stringify(msg, null, 2);
          return msg;
        };

        const sendToParent = (type, args) => {
          window.parent.postMessage({
            type: 'CONSOLE_LOG',
            payload: {
              type,
              content: Array.from(args).map(formatMessage).join(' '),
              timestamp: Date.now()
            }
          }, '*');
        };

        console.log = (...args) => {
          sendToParent('log', args);
          originalLog.apply(console, args);
        };
        console.error = (...args) => {
          sendToParent('error', args);
          originalError.apply(console, args);
        };
        console.warn = (...args) => {
          sendToParent('warn', args);
          originalWarn.apply(console, args);
        };

        window.onerror = (message, source, lineno, colno, error) => {
          sendToParent('error', [\`Runtime Error: \${message} at line \${lineno}:\${colno}\`]);
        };

        try {
          ${js}
        } catch (err) {
          sendToParent('error', [err.message]);
        }
      </script>
    </body>
    </html>
  `;
};
