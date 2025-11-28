import { useState } from 'react'
import { Button } from './components/ui/button'
import { config } from './config'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="bg-card rounded-lg shadow-lg p-8 max-w-md w-full border">
        <h1 className="text-3xl font-bold text-foreground mb-4 text-center">
          {config.appTitle} 🌍
        </h1>
        <p className="text-muted-foreground text-center mb-6">
          This is a React component that will be compiled to a web component using Vite, Tailwind, and shadcn/ui.
        </p>
        
        {/* Environment info */}
        <div className="text-xs text-muted-foreground mb-4 p-2 bg-muted rounded">
          <div>Version: {config.version}</div>
          <div>API: {config.apiUrl}</div>
          <div>Debug: {config.debugMode ? 'ON' : 'OFF'}</div>
          <div>Build: {config.buildTime}</div>
        </div>
        
        <div className="flex flex-col items-center m-auto gap-4 max-w-1/2">
          <Button 
            onClick={() => setCount(count + 1)}
            className="w-full button-glow custom-button"
          >
            Count: {count}
          </Button>
          <Button 
            onClick={() => setCount(0)}
            size="sm"
            className="w-full button-glow custom-button"
          >
            Reset
          </Button>
        </div>
      </div>
    </div>
  )
}

export default App
