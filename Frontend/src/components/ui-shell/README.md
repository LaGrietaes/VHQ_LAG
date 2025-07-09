# UI-Shell Framework

A comprehensive framework for creating consistent, feature-rich agent interfaces with universal tools and dynamic agent-specific functionality.

## Overview

The UI-Shell provides a standardized interface for all agents with:
- **Universal Action Bar**: Common tools like undo/redo, play/pause/reset, save/export/import
- **Dynamic Agent Tools**: Agent-specific controls and features
- **Progress Tracking**: Real-time progress bars and status indicators
- **History Management**: Action history and undo/redo functionality
- **Responsive Design**: Works across all screen sizes
- **Theme Integration**: Consistent with the VHQ design system

## Components

### ActionBar
The core component providing universal controls for all agents.

**Props:**
- `agentId`: Unique identifier for the agent
- `agentName`: Display name for the agent
- `status`: Current agent status ('idle' | 'active' | 'paused' | 'error' | 'completed')
- `progress`: Progress percentage (0-100)
- `canUndo/canRedo`: Boolean flags for undo/redo availability
- `onUndo/onRedo`: Callback functions for undo/redo actions
- `onPlay/onPause/onReset`: Callback functions for agent control
- `onSave/onExport/onImport`: Callback functions for file operations
- `children`: Agent-specific tools and controls

### UIShell
The main wrapper component that provides the complete interface framework.

**Props:**
- All ActionBar props
- `children`: Main agent content
- `onBack/onClose`: Navigation callbacks
- `onMaximize/onMinimize`: Window control callbacks
- `showChat/onChatToggle`: Chat panel controls
- `showSettings/onSettingsToggle`: Settings panel controls
- `title/subtitle`: Agent display information
- `agentSpecificTools`: Agent-specific tools component

## Usage

### Basic Implementation

```tsx
import { UIShell } from '@/components/ui-shell';
import { GhostAgentTools } from '@/components/ui-shell';

export default function GhostAgentPage() {
  const [status, setStatus] = useState<'idle' | 'active' | 'paused'>('idle');
  const [progress, setProgress] = useState(0);

  return (
    <UIShell
      agentId="ghost"
      agentName="GHOST AGENT"
      status={status}
      progress={progress}
      title="Ghost Writer AI"
      subtitle="Advanced Content Generation & Management"
      agentSpecificTools={<GhostAgentTools />}
      onPlay={() => setStatus('active')}
      onPause={() => setStatus('paused')}
      onReset={() => {
        setStatus('idle');
        setProgress(0);
      }}
    >
      {/* Your agent content here */}
      <div className="p-6">
        <h1>Ghost Agent Content</h1>
      </div>
    </UIShell>
  );
}
```

### Creating Agent-Specific Tools

Create custom tools for your agent:

```tsx
// components/ui-shell/agent-tools/MyAgentTools.tsx
import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export const MyAgentTools: React.FC = () => {
  const [mode, setMode] = useState('default');

  return (
    <div className="flex items-center justify-between w-full">
      <div className="flex items-center space-x-4">
        <span className="text-xs font-mono text-muted-foreground">MODE:</span>
        <div className="flex items-center space-x-2">
          <Button
            size="sm"
            variant={mode === 'default' ? "default" : "outline"}
            onClick={() => setMode('default')}
            className="h-7 px-3"
          >
            DEFAULT
          </Button>
          <Button
            size="sm"
            variant={mode === 'advanced' ? "default" : "outline"}
            onClick={() => setMode('advanced')}
            className="h-7 px-3"
          >
            ADVANCED
          </Button>
        </div>
      </div>

      <div className="flex items-center space-x-2">
        <Button size="sm" variant="outline" className="h-7 px-3">
          ANALYZE
        </Button>
        <Button size="sm" variant="outline" className="h-7 px-3">
          GENERATE
        </Button>
      </div>
    </div>
  );
};
```

### Integration with Existing Agents

To integrate with existing agent pages:

1. **Replace the current layout** with UIShell
2. **Move agent-specific controls** to the agentSpecificTools prop
3. **Update status management** to use the standardized status system
4. **Add progress tracking** for better UX

Example migration:

```tsx
// Before
<div className="min-h-screen bg-background">
  <div className="p-6 border-b border-border">
    <div className="flex items-center justify-between">
      <h1>Ghost Agent</h1>
      <div className="flex space-x-2">
        <Button>Start</Button>
        <Button>Pause</Button>
        <Button>Reset</Button>
      </div>
    </div>
  </div>
  {/* Agent content */}
</div>

// After
<UIShell
  agentId="ghost"
  agentName="GHOST AGENT"
  status={status}
  progress={progress}
  title="Ghost Writer AI"
  agentSpecificTools={<GhostAgentTools />}
  onPlay={handlePlay}
  onPause={handlePause}
  onReset={handleReset}
>
  {/* Agent content */}
</UIShell>
```

## Features

### Universal Controls
- **Undo/Redo**: Standard history management
- **Play/Pause/Reset**: Agent lifecycle control
- **Save/Export/Import**: File operations
- **History**: Action history panel
- **Settings**: Agent configuration

### Dynamic Tools
- **Agent-Specific**: Custom controls for each agent
- **Responsive**: Adapts to different screen sizes
- **Consistent**: Follows design system patterns

### Status Management
- **Real-time**: Live status updates
- **Visual**: Color-coded status indicators
- **Progress**: Animated progress bars

### Side Panels
- **Chat**: Integrated chat interface
- **Settings**: Agent configuration panel
- **Collapsible**: Can be shown/hidden

## Best Practices

1. **Consistent Naming**: Use uppercase for agent names and labels
2. **Status Management**: Always provide accurate status updates
3. **Progress Tracking**: Show progress for long-running operations
4. **Responsive Design**: Ensure tools work on all screen sizes
5. **Accessibility**: Include proper ARIA labels and keyboard navigation

## Customization

### Theming
The UI-Shell uses the VHQ design system. Customize colors and styles through CSS variables:

```css
:root {
  --primary: 358 72% 45%;
  --background: 224 71.4% 4.1%;
  --foreground: 210 20% 98%;
  /* ... other variables */
}
```

### Layout
Modify the layout by overriding the component styles or extending the components.

### Agent Tools
Create custom agent tools by following the pattern in the existing tools components.

## Demo

Visit `/ui-shell-demo` to see the framework in action with different agents. 