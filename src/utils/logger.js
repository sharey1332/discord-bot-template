const colors = {
  reset: '\x1b[0m',
  dim: '\x1b[2m',
  red: '\x1b[31m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  cyan: '\x1b[36m',
}

function timestamp() {
  return new Date().toLocaleTimeString('en-US', { hour12: false })
}

export const logger = {
  info: (message, ...args) => {
    console.log(`${colors.dim}[${timestamp()}]${colors.reset} ${colors.cyan}INFO${colors.reset}  ${message}`, ...args)
  },

  success: (message, ...args) => {
    console.log(`${colors.dim}[${timestamp()}]${colors.reset} ${colors.green}OK${colors.reset}    ${message}`, ...args)
  },

  warn: (message, ...args) => {
    console.log(`${colors.dim}[${timestamp()}]${colors.reset} ${colors.yellow}WARN${colors.reset}  ${message}`, ...args)
  },

  error: (message, ...args) => {
    console.log(`${colors.dim}[${timestamp()}]${colors.reset} ${colors.red}ERROR${colors.reset} ${message}`, ...args)
  },

  debug: (message, ...args) => {
    if (process.env.NODE_ENV === 'development') {
      console.log(`${colors.dim}[${timestamp()}]${colors.reset} ${colors.blue}DEBUG${colors.reset} ${message}`, ...args)
    }
  },
}
