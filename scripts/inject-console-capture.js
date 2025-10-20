const fs = require('fs');
const path = require('path');

const scriptTag = '<script src="/dashboard-console-capture.js"></script>';

function injectScript(filePath) {
  try {
    let content = fs.readFileSync(filePath, 'utf8');
    
    if (!content.includes('dashboard-console-capture.js')) {
      // Try to inject before </head>
      if (content.includes('</head>')) {
        content = content.replace('</head>', `${scriptTag}\n</head>`);
      } 
      // Or before </body>
      else if (content.includes('</body>')) {
        content = content.replace('</body>', `${scriptTag}\n</body>`);
      }
      
      fs.writeFileSync(filePath, content, 'utf8');
      console.log(`Injected console capture script into ${filePath}`);
    }
  } catch (error) {
    console.error(`Error processing ${filePath}:`, error);
  }
}

// Process .next/server/app directory
const nextDir = path.join(process.cwd(), '.next', 'server', 'app');

function processDirectory(dir) {
  if (!fs.existsSync(dir)) return;
  
  const files = fs.readdirSync(dir);
  
  files.forEach(file => {
    const filePath = path.join(dir, file);
    const stat = fs.statSync(filePath);
    
    if (stat.isDirectory()) {
      processDirectory(filePath);
    } else if (file.endsWith('.html')) {
      injectScript(filePath);
    }
  });
}

processDirectory(nextDir);